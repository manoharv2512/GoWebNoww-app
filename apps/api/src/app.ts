import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import { allowedOrigins, env } from "./config/env.js";
import { docsRouter } from "./docs/docs.routes.js";
import { openApiSpec } from "./docs/openapi.js";
import { authRouter } from "./features/auth/auth.routes.js";
import { contactLeadRouter } from "./features/contactLeads/contactLead.routes.js";
import { demoRequestRouter } from "./features/demoRequests/demoRequest.routes.js";
import { homeRouter } from "./features/home/home.routes.js";
import { newsletterRouter } from "./features/newsletter/newsletter.routes.js";
import { logger } from "./lib/logger.js";
import { HttpError } from "./lib/httpError.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { healthRouter } from "./routes/health.routes.js";

const currentDir = dirname(fileURLToPath(import.meta.url));
const webDistPath = resolve(currentDir, "../..", "web", "dist");
const webIndexPath = resolve(webDistPath, "index.html");

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  // Only apply CORS to API routes, and always allow same-origin requests
  // so static assets (JS/CSS/images) and the served SPA are never blocked.
  app.use("/api", (req, res, next) => {
    const selfOrigin = `${req.protocol}://${req.get("host")}`;
    cors({
      origin: (origin, callback) => {
        if (
          !origin ||
          origin === selfOrigin ||
          allowedOrigins.includes("*") ||
          allowedOrigins.includes(origin)
        ) {
          callback(null, true);
          return;
        }
        callback(new HttpError(403, `Origin ${origin} is not allowed by CORS`));
      },
      credentials: true,
    })(req, res, next);
  });

  app.use(express.json({ limit: "1mb" }));
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 200,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );
  app.use(pinoHttp({ logger }));

  app.use("/health", healthRouter);
  app.use("/api/health", healthRouter);
  app.use("/api/home", homeRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/demo-requests", demoRequestRouter);
  app.use("/api/newsletter", newsletterRouter);
  app.use("/api/contact-leads", contactLeadRouter);
  app.get("/api/docs.json", (_req, res) => {
    res.json(openApiSpec);
  });
  app.use("/api/docs", docsRouter);

  app.use("/api", notFound);

  const shouldServeWeb =
    (env.NODE_ENV === "production" || env.SERVE_WEB) && existsSync(webIndexPath);

  if (shouldServeWeb) {
    app.use(express.static(webDistPath));
    app.get("*", (_req, res) => {
      res.sendFile(webIndexPath);
    });
  } else {
    app.use(notFound);
  }

  app.use(errorHandler);

  return app;
}
