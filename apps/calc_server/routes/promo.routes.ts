import { Router, Request, Response } from "express";
import { Promo } from "../models/promo";

const router = Router();

// POST /promo/validate - Validate promo codes
router.post("/promo/validate", async (req: Request, res: Response) => {
  try {
    const { code, totalAmount } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Promo code is required",
      });
    }

    const promo = await Promo.findOne({
      code: code.toUpperCase(),
      isActive: true,
      validFrom: { $lte: new Date() },
      validUntil: { $gte: new Date() },
    });

    if (!promo) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired promo code",
      });
    }

    if (promo.usageLimit && promo.usedCount >= promo.usageLimit) {
      return res.status(400).json({
        success: false,
        message: "Promo code usage limit exceeded",
      });
    }

    if (promo.minPurchase && totalAmount < promo.minPurchase) {
      return res.status(400).json({
        success: false,
        message: `Minimum purchase amount of ${promo.minPurchase} required`,
      });
    }

    let discountAmount = 0;
    if (promo.discountType === "percentage") {
      discountAmount = (totalAmount * promo.discountValue) / 100;
      if (promo.maxDiscount && discountAmount > promo.maxDiscount) {
        discountAmount = promo.maxDiscount;
      }
    } else {
      discountAmount = promo.discountValue;
    }

    const finalAmount = Math.max(0, totalAmount - discountAmount);

    res.json({
      success: true,
      data: {
        code: promo.code,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        discountAmount,
        finalAmount,
        description: promo.description,
      },
    });
  } catch (error) {
    console.error("Error validating promo code:", error);
    res.status(500).json({
      success: false,
      message: "Failed to validate promo code",
    });
  }
});

export { router as promoRoutes };
