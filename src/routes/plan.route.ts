import { Router } from "express";
import { createPlans } from "../controllers/plan.controller";

const router = Router();

router.post("/create-plans", createPlans);

export default router;
