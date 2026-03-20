import { Router } from "express";
import {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan,
} from "../controllers/loan.controller";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";
import { ROLES } from "../../../constants/roles";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize({ allowedRoles: [ROLES.OFFICER, ROLES.MANAGER, ROLES.ADMIN] }),
  getAllLoans
);

router.get(
  "/:id",
  authenticate,
  authorize({ allowedRoles: [ROLES.OFFICER, ROLES.MANAGER, ROLES.ADMIN] }),
  getLoanById
);

router.post(
  "/",
  authenticate,
  authorize({ allowedRoles: [ROLES.MANAGER, ROLES.ADMIN] }),
  createLoan
);

router.put(
  "/:id",
  authenticate,
  authorize({ allowedRoles: [ROLES.MANAGER, ROLES.ADMIN] }),
  updateLoan
);

router.delete(
  "/:id",
  authenticate,
  authorize({ allowedRoles: [ROLES.ADMIN] }),
  deleteLoan
);

export default router;
