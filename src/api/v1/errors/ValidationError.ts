import { AppError } from "./AppError";
import { HTTP_STATUS } from "../../../constants/httpStatus";

export class ValidationError extends AppError {
  constructor(
    message = "Invalid request data",
    code = "VALIDATION_ERROR"
  ) {
    super(message, HTTP_STATUS.BAD_REQUEST, code);
  }
}