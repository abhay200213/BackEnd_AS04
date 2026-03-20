import { AppError } from "./AppError";
import { HTTP_STATUS } from "../../../constants/httpStatus";

export class AuthenticationError extends AppError {
  constructor(
    message = "Unauthorized",
    code = "TOKEN_INVALID"
  ) {
    super(message, HTTP_STATUS.UNAUTHORIZED, code);
  }
}