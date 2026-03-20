import { NextFunction, Request, Response } from "express";
import { normalizeError } from "../utils/errorUtils";
import { writeErrorLog } from "../utils/logger";

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const normalized = normalizeError(error);
  const timestamp = new Date().toISOString();

  const logEntry = [
    `[${timestamp}]`,
    `${req.method} ${req.originalUrl}`,
    `Status: ${normalized.statusCode}`,
    `Code: ${normalized.code}`,
    `Message: ${normalized.message}`,
    error instanceof Error && error.stack ? `Stack: ${error.stack}` : "",
    "--------------------------------------------------",
  ]
    .filter(Boolean)
    .join("\n");

  writeErrorLog(logEntry);

  res.status(normalized.statusCode).json({
    success: false,
    error: {
      message: normalized.message,
      code: normalized.code,
    },
    timestamp,
  });
};