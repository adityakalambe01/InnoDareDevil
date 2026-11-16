import "server-only";

import mongoose, { type Mongoose } from "mongoose";
import { getMongoUri } from "./env";
import { AppError, toPublicError } from "@/lib/errors";

type MongooseCache = {
  connection: Mongoose | null;
  promise: Promise<Mongoose> | null;
};

declare global {
  // Reuse the connection across Next.js hot reloads in development.
  var mongooseCache: MongooseCache | undefined;
}

const cache = (globalThis.mongooseCache ??= { connection: null, promise: null });

mongoose.set("sanitizeFilter", true);

export function normalizeDatabaseError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return new AppError("VALIDATION_ERROR", "Database input validation failed.", { cause: error });
  }

  if (isDuplicateKeyError(error)) {
    return new AppError("CONFLICT", "A record with the same unique value already exists.", { cause: error });
  }

  return new AppError("INTERNAL_ERROR", "A database operation failed.", { cause: error });
}

export function toDatabaseErrorResponse(error: unknown) {
  return toPublicError(normalizeDatabaseError(error));
}

function isDuplicateKeyError(error: unknown): error is { code: 11000 } {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

export async function connectToDatabase(): Promise<Mongoose> {
  if (cache.connection) return cache.connection;

  const mongodbUri = getMongoUri();
  if (!mongodbUri) {
    throw new AppError("INTERNAL_ERROR", "MONGODB_URI is required for database access.");
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(mongodbUri, {
      bufferCommands: false,
      maxPoolSize: 10,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 10_000,
      autoIndex: process.env.NODE_ENV !== "production",
    });
  }

  try {
    cache.connection = await cache.promise;
    return cache.connection;
  } catch (error) {
    cache.promise = null;
    throw normalizeDatabaseError(error);
  }
}
