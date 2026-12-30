import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { z } from "zod";

const currentDir = dirname(fileURLToPath(import.meta.url));
const apiRoot = resolve(currentDir, "../..");
const appEnv =
  process.env.APP_ENV ||
  (process.env.NODE_ENV === "production" ? "production" : "development");
const modeEnvPath = resolve(apiRoot, `.env.${appEnv}`);
const envPath = resolve(apiRoot, ".env");
const exampleEnvPath = resolve(apiRoot, ".env.example");

// Load order (existing process.env values always win):
// 1. apps/api/.env.development or apps/api/.env.production
// 2. apps/api/.env (keeps Hostinger & legacy single-file setup working)
// 3. apps/api/.env.example (non-production fallback)
if (existsSync(modeEnvPath)) {
  config({ path: modeEnvPath });
}
if (existsSync(envPath)) {
  config({ path: envPath });
} else if (
  !existsSync(modeEnvPath) &&
  process.env.NODE_ENV !== "production" &&
  existsSync(exampleEnvPath)
) {
  config({ path: exampleEnvPath });
}

const EnvSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    PORT: z.coerce.number().int().positive().default(4000),
    WEB_ORIGIN: z.string().min(1).default("http://localhost:5173"),
    SERVE_WEB: z
      .enum(["true", "false"])
      .optional()
      .transform((v) => v === "true"),
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z.string().min(32),
    ADMIN_EMAIL: z.string().email().default("admin@knectaa.in"),
    ADMIN_PASSWORD: z.string().min(8).default("ChangeMe123!"),
    WHATSAPP_NUMBER: z.string().min(10).max(20).default("919225193354"),
  })
  .superRefine((value, context) => {
    if (
      value.NODE_ENV === "production" &&
      value.JWT_SECRET.includes("change-this")
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["JWT_SECRET"],
        message: "Set a strong production JWT_SECRET before deploying.",
      });
    }
  });

export const env = EnvSchema.parse(process.env);

export const allowedOrigins = env.WEB_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
