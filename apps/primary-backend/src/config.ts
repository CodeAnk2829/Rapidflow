import "dotenv/config";

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

// No fallback: a guessable default would let anyone forge login tokens.
export const JWT_SECRET = requireEnv("JWT_SECRET");

// Comma-separated list of origins allowed to call the API,
// e.g. "https://rapidflow.vercel.app,http://localhost:3000".
export const CORS_ORIGINS = (process.env.CORS_ORIGIN || "http://localhost:3000")
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean);
