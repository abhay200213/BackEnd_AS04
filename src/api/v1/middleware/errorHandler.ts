import { NextFunction, Request, Response } from "express";
import { normalizeError } from "../utils/errorUtils";

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const normalized = normalizeError(error);

  console.error("[ERROR]", {
    message: normalized.message,
    code: normalized.code,
    statusCode: normalized.statusCode,
    originalError: error instanceof Error ? error.stack : error,
  });

  res.status(normalized.statusCode).json({
    success: false,
    error: {
      message: normalized.message,
      code: normalized.code,
    },
    timestamp: new Date().toISOString(),
  });
};