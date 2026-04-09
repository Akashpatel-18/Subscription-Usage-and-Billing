import { Router } from "express";
import {
  createUser,
  getBillingSummary,
  getUsages,
} from "../controllers/user.controller";

const router = Router();

router.post("/create-user", createUser);
router.get("/:id/current-usage", getUsages);
router.get("/:id/billing-summary", getBillingSummary);

export default router;
