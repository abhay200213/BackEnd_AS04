import { Request, Response, NextFunction } from "express";
import { firebaseAuth } from "../../../config/firebase";
import { ValidationError } from "../errors/ValidationError";
import { ROLES } from "../../../constants/roles";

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

    const validRoles = Object.values(ROLES);

    if (!validRoles.includes(role)) {
      return next(
        new ValidationError(
          "role must be one of: officer, manager, admin",
          "INVALID_ROLE"
        )
      );
    }

    await firebaseAuth.setCustomUserClaims(uid, { role });

    res.status(200).json({
      message: "Custom claims updated successfully",
      data: {
        uid,
        role,
        customClaims: { role },
      },
    });
  } catch (error) {
    next(error);
  }
};
