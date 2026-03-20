import { AppError } from "./AppError";
import { HTTP_STATUS } from "../../../constants/httpStatus";

export class AuthorizationError extends AppError {
  constructor(
    message = "Forbidden: Insufficient role",
    code = "INSUFFICIENT_ROLE"
  ) {
    super(message, HTTP_STATUS.FORBIDDEN, code);
  }
}