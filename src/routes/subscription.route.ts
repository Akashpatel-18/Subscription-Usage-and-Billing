import { Router } from "express";
import { createSubscription } from "../controllers/subscription.controller";

const router = Router();

router.post("/create-subscription", createSubscription);

export default router;
