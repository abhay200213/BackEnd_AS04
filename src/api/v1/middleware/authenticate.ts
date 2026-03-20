import { NextFunction, Request, Response } from "express";
import { firebaseAuth } from "../../../config/firebase";
import { AuthenticationError } from "../errors/AuthenticationError";

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return next(
        new AuthenticationError(
          "Unauthorized: No token provided",
          "TOKEN_NOT_FOUND"
        )
      );
    }

    if (!authHeader.startsWith("Bearer ")) {
      return next(
        new AuthenticationError(
          "Unauthorized: Invalid token",
          "TOKEN_INVALID"
        )
      );
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(
        new AuthenticationError(
          "Unauthorized: No token provided",
          "TOKEN_NOT_FOUND"
        )
      );
    }

    const decodedToken = await firebaseAuth.verifyIdToken(token);

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      role: decodedToken.role as string | undefined,
    };

    next();
  } catch (_error) {
    return next(
      new AuthenticationError(
        "Unauthorized: Invalid token",
        "TOKEN_INVALID"
      )
    );
  }
};