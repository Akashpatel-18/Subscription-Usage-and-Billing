import { Request, Response } from "express";
import { prisma } from "../config/db";

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.create({
      data: { name: req.body.name },
    });

    return res.status(201).json(user);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const getUsages = async (req: Request, res: Response) => {
  try {
    const userUsage = await prisma.usageRecords.findFirst({
      where: { userId: Number(req.params.id) },
      include: { user: true },
    });

    if (!userUsage) {
      return res.status(404).json({ message: "usage records not found" });
    }

    const userCurrentSubscription = await prisma.subscriptions.findFirst({
      where: { userId: Number(userUsage?.user.id) },
      include: { plan: true },
    });

    if (!userCurrentSubscription) {
      return res.status(404).json({ message: "user subscription not found" });
    }

    return res.status(200).json({
      totalUnitsUsed: userUsage.usedUnits,
      ["remaining units"]:
        Number(userCurrentSubscription.plan.monthlyQuota) -
        Number(userUsage.usedUnits),
      planInfo: userCurrentSubscription.plan,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const getBillingSummary = async (req: Request, res: Response) => {
  let extraUnits: number = 0;
  let extraCharges: number = 0;

  try {
    const userUsage = await prisma.usageRecords.findFirst({
      where: { userId: Number(req.params.id) },
      include: { user: true },
    });

    if (!userUsage) {
      return res.status(404).json({ message: "usage records not found" });
    }

    const userCurrentSubscription = await prisma.subscriptions.findFirst({
      where: { userId: Number(userUsage?.user.id) },
      include: { plan: true },
    });

    if (!userCurrentSubscription) {
      return res.status(404).json({ message: "user subscription not found" });
    }

    const userCurrentPlan = userCurrentSubscription.plan;

    if (Number(userUsage.usedUnits) <= Number(userCurrentPlan.monthlyQuota)) {
      extraUnits = 0;
      extraCharges = 0;
    }

    if (Number(userUsage.usedUnits) > Number(userCurrentPlan.monthlyQuota)) {
      extraUnits =
        Number(userUsage.usedUnits) - Number(userCurrentPlan.monthlyQuota);
      extraCharges = Number(
        extraUnits * Number(userCurrentPlan.extraChargePerUnit)
      );
    }

    return res.status(200).json({
      totalUsage: userUsage.usedUnits,
      planQuota: userCurrentPlan.monthlyQuota,
      extraUnits: extraUnits,
      extraCharges: extraCharges,
      planInfo: userCurrentSubscription.plan,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
