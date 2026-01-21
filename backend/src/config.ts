import "dotenv/config";
import { ONE_HOUR_IN_MS, ONE_HOUR_IN_SECONDS } from "./api/auth/auth";

type Config = {
  baseURL: string;
  port: string;
  environment: string;
  databaseURL: string;
  jwtDefaultDuration: number;
  cookieDefaultDuration: number;
  jwtSecret: string;
  clientURL: string;
}

function envOrThrow(key: string) {
  const val = process.env[key];
  if (!val) {
    throw new Error(`${key} must be defined in .env`);
  }
  return val;
}

export const config: Config = {
  baseURL: envOrThrow("BASE_URL"),
  port: envOrThrow("PORT"),
  environment: envOrThrow("NODE_ENV"),
  databaseURL: envOrThrow("DATABASE_URL"),
  jwtDefaultDuration: ONE_HOUR_IN_SECONDS,
  cookieDefaultDuration: ONE_HOUR_IN_MS,
  jwtSecret: envOrThrow("JWT_SECRET"),
  clientURL: envOrThrow("CLIENT_URL"),
}