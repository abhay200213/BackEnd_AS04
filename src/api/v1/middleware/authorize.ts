import { NextFunction, Request, Response } from "express";
import { AuthorizationError } from "../errors/AuthorizationError";
import { AuthenticationError } from "../errors/AuthenticationError";

interface AuthorizeOptions {
  allowedRoles: string[];
}

export const authorize =
  ({ allowedRoles }: AuthorizeOptions) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(
        new AuthenticationError(
          "Unauthorized: No token provided",
          "TOKEN_NOT_FOUND"
        )
      );
    }

    const userRole = req.user.role;

    if (!userRole || !allowedRoles.includes(userRole)) {
      return next(
        new AuthorizationError(
          "Forbidden: Insufficient role",
          "INSUFFICIENT_ROLE"
        )
      );
    }

    next();
  };