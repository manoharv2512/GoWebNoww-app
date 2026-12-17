import { Prisma } from "@prisma/client";
import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { HttpError } from "../lib/httpError.js";
import { logger } from "../lib/logger.js";

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: error.issues[0]?.message ?? "Validation failed",
      errors: error.flatten(),
    });
    return;
  }

  if (error instanceof HttpError) {
    res.status(error.statusCode).json({
      message: error.message,
    });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      res.status(409).json({ message: "Record already exists" });
      return;
    }
    if (error.code === "P2025") {
      res.status(404).json({ message: "Record not found" });
      return;
    }
    if (error.code === "P2021") {
      res.status(503).json({
        message: "Database tables are not initialized. Run prisma db push.",
      });
      return;
    }
    if (error.code === "P1000" || error.code === "P1001") {
      res.status(503).json({
        message: "Database is unavailable. Ensure MySQL is running and check DATABASE_URL.",
      });
      return;
    }
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    res.status(503).json({
      message: "Database is unavailable. Ensure MySQL is running and check DATABASE_URL.",
    });
    return;
  }

  logger.error({ err: error, path: req.originalUrl }, "Unhandled API error");
  res.status(500).json({ message: "Internal server error" });
};
