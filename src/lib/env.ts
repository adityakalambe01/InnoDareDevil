type ServerEnvironment = {
  appUrl: URL;
  mongodbUri?: string;
};

/** Parse and validate server-only configuration at the point it is needed. */
export function getServerEnvironment(): ServerEnvironment {
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  const rawConfigured = process.env.APP_URL?.trim();
  const configuredUrl =
    rawConfigured && !(process.env.VERCEL === "1" && rawConfigured.startsWith("http://localhost"))
      ? rawConfigured
      : vercelHost
      ? `https://${vercelHost}`
      : undefined;

  if (process.env.NODE_ENV === "production" && !configuredUrl) {
    throw new Error("APP_URL must be configured in production.");
  }

  const rawUrl = configuredUrl || "http://localhost:3000";
  let appUrl: URL;

  try {
    appUrl = new URL(rawUrl);
  } catch {
    throw new Error("APP_URL must be a valid absolute URL.");
  }

  if (
    !["http:", "https:"].includes(appUrl.protocol) ||
    appUrl.username ||
    appUrl.password ||
    (appUrl.pathname !== "/" && appUrl.pathname !== "") ||
    appUrl.search ||
    appUrl.hash
  ) {
    throw new Error("APP_URL must be an HTTP(S) origin without credentials, path, query, or fragment.");
  }

  if (process.env.NODE_ENV === "production" && appUrl.protocol !== "https:") {
    throw new Error("APP_URL must use HTTPS in production.");
  }

  return { appUrl, mongodbUri: getMongoUri() };
}

export function getMongoUri(): string | undefined {
  const mongodbUri = process.env.MONGODB_URI?.trim() || undefined;
  if (mongodbUri && !/^mongodb(?:\+srv)?:\/\/\S+$/i.test(mongodbUri)) {
    throw new Error("MONGODB_URI must use a valid mongodb:// or mongodb+srv:// URI.");
  }
  return mongodbUri;
}

/** Require a server secret without returning it in an error message. */
export function requireSecret(name: string): string {
  const value = process.env[name];
  if (
    !value ||
    value.length < 32 ||
    /replace[-_ ]?with|change[-_ ]?me|your[-_ ]/i.test(value)
  ) {
    throw new Error(`${name} must be set to a secret with at least 32 characters.`);
  }
  return value;
}
