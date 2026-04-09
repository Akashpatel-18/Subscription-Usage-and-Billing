import { Request, Response } from "express";
import { prisma } from "../config/db";

export const createSubscription = async (req: Request, res: Response) => {
  const { userId, planId } = req.body;
  try {
    const subscription = await prisma.subscriptions.create({
      data: { userId, planId, isActive: true },
    });

    return res.status(201).json(subscription);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
