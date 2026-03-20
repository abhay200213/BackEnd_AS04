import { Router } from "express";
import { setUserRole } from "../controllers/admin.controller";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";
import { ROLES } from "../../../constants/roles";

const router = Router();

router.post(
  "/set-role",
  authenticate,
  authorize({ allowedRoles: [ROLES.ADMIN] }),
  setUserRole
);

export default router;