import { Router } from "express";
import {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan,
} from "../controllers/loan.controller";
import { authenticate } from "../middleware/authenticate";

const router = Router();

router.get("/", authenticate, getAllLoans);
router.get("/:id", authenticate, getLoanById);
router.post("/", createLoan);
router.put("/:id", updateLoan);
router.delete("/:id", deleteLoan);

export default router;