import { Request, Response } from "express";
import { prisma } from "../config/db";

export const createUpdateUsage = async (req: Request, res: Response) => {
  const { userId, action } = req.body;
  try {
    const userUsage = await prisma.usageRecords.findFirst({
      where: { userId },
    });

    if (userUsage) {
      await prisma.usageRecords.update({
        where: { id: userUsage.id },
        data: { usedUnits: { increment: 1 } },
      });

      return res.status(200).json({ message: "usage updated!!!" });
    }

    const createdUsage = await prisma.usageRecords.create({
      data: { userId, action, usedUnits: 1 },
    });

    return res.status(201).json(createdUsage);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
