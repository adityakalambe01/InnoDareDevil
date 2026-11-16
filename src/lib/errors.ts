export type ErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

const publicErrorDetails: Record<ErrorCode, { status: number; message: string }> = {
  VALIDATION_ERROR: { status: 400, message: "Please check your input and try again." },
  UNAUTHORIZED: { status: 401, message: "Authentication is required." },
  FORBIDDEN: { status: 403, message: "You do not have permission to perform this action." },
  NOT_FOUND: { status: 404, message: "The requested resource was not found." },
  CONFLICT: { status: 409, message: "The request conflicts with the current resource state." },
  RATE_LIMITED: { status: 429, message: "Too many requests. Please try again later." },
  INTERNAL_ERROR: { status: 500, message: "Something went wrong. Please try again." },
};

export class AppError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "AppError";
  }

  get status(): number {
    return publicErrorDetails[this.code].status;
  }
}

export function toPublicError(error: unknown): { code: ErrorCode; message: string; status: number } {
  if (error instanceof AppError) {
    return { code: error.code, ...publicErrorDetails[error.code] };
  }
  return { code: "INTERNAL_ERROR", ...publicErrorDetails.INTERNAL_ERROR };
}
