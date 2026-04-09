import { Router } from "express";
import { createUpdateUsage } from "../controllers/usage.controller";

const router = Router();

router.post("/", createUpdateUsage);

export default router;
