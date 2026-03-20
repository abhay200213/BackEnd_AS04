import { Request, Response, NextFunction } from "express";
import { firebaseAuth } from "../../../config/firebase";
import { ValidationError } from "../errors/ValidationError";

export const setUserRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { uid, role } = req.body;

    if (!uid || !role) {
      return next(
        new ValidationError("uid and role are required", "VALIDATION_ERROR")
      );
    }

    await firebaseAuth.setCustomUserClaims(uid, { role });

    res.status(200).json({
      message: "Custom claims updated successfully",
      data: {
        uid,
        role,
      },
    });
  } catch (error) {
    next(error);
  }
};