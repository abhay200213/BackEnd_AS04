import { AppError } from "./AppError";
import { HTTP_STATUS } from "../../../constants/httpStatus";

export class NotFoundError extends AppError {
  constructor(
    message = "Resource not found",
    code = "RESOURCE_NOT_FOUND"
  ) {
    super(message, HTTP_STATUS.NOT_FOUND, code);
  }
}