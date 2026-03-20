import { Request, Response, NextFunction } from "express";
import { firebaseAuth } from "../../../config/firebase";
import { NotFoundError } from "../errors/NotFoundError";

export const getCurrentUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const uid = req.user?.uid;

    if (!uid) {
      return next(
        new NotFoundError("Authenticated user not found", "USER_NOT_FOUND")
      );
    }

    const userRecord = await firebaseAuth.getUser(uid);

    res.status(200).json({
      message: "User details retrieved",
      data: {
        uid: userRecord.uid,
        email: userRecord.email,
        emailVerified: userRecord.emailVerified,
        customClaims: userRecord.customClaims ?? {},
      },
    });
  } catch (error) {
    next(error);
  }
};