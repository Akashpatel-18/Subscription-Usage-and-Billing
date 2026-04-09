import { Request, Response } from "express";
import { prisma } from "../config/db";

// seed for one time only
export const createPlans = async (req: Request, res: Response) => {
  try {
    const Plans = [
      {
        name: "Free",
        monthlyQuota: 30, // 30 request
        extraChargePerUnit: 20,
      },
      {
        name: "Monthly",
        monthlyQuota: 100, // 100 request
        extraChargePerUnit: 50,
      },
      {
        name: "Yearly",
        monthlyQuota: 300, // 300 request
        extraChargePerUnit: 100,
      },
    ];

    await prisma.plans.createMany({ data: Plans });

    return res.status(201).json({ message: "Plans inserted!!!" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
