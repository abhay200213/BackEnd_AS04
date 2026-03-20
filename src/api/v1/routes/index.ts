import { Router } from "express";
import loanRoutes from "./loan.routes";
import authRoutes from "./auth.routes";
import adminRoutes from "./admin.routes";

const router = Router();

router.use("/loans", loanRoutes);
router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);

export default router;