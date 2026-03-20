import { AppError } from "../errors/AppError";
import { HTTP_STATUS } from "../../../constants/httpStatus";

export interface NormalizedError {
  statusCode: number;
  message: string;
  code: string;
}

export const normalizeError = (error: unknown): NormalizedError => {
  if (error instanceof AppError) {
    return {
      statusCode: error.statusCode,
      message: error.message,
      code: error.code,
    };
  }

  if (error instanceof Error) {
    return {
      statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
      message: error.message || "Internal server error",
      code: "INTERNAL_SERVER_ERROR",
    };
  }

  return {
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message: "Internal server error",
    code: "INTERNAL_SERVER_ERROR",
  };
};