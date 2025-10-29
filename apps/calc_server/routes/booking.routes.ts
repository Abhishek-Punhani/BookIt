import { Router, Request, Response } from "express";
import { Booking } from "../models/booking";
import { Experience } from "../models/experience";
import { Promo } from "../models/promo";
import mongoose from "mongoose";

const router = Router();

// POST /bookings - Accept booking details and store them
router.post("/bookings", async (req: Request, res: Response) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const {
      experienceId,
      userName,
      userEmail,
      phone,
      participants,
      selectedSlot,
      promoCode,
    } = req.body;

    // Validate required fields
    if (
      !experienceId ||
      !userName ||
      !userEmail ||
      !participants ||
      !selectedSlot
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Find experience
    const experience = await Experience.findById(experienceId).session(session);
    if (!experience) {
      await session.abortTransaction();
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    // Check if slot is available
    const slotIndex = experience.availableSlots.findIndex(
      (slot) =>
        slot.date.toISOString().split("T")[0] ===
          new Date(selectedSlot.date).toISOString().split("T")[0] &&
        slot.time === selectedSlot.time
    );

    if (slotIndex === -1) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: "Selected slot not found",
      });
    }

    const slot = experience.availableSlots[slotIndex];
    if (slot.available - slot.booked < participants) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: "Not enough slots available",
      });
    }

    // Calculate prices
    let totalPrice = experience.price * participants;
    let discountAmount = 0;
    let finalPrice = totalPrice;

    // Apply promo code if provided
    if (promoCode) {
      const promo = await Promo.findOne({
        code: promoCode.toUpperCase(),
        isActive: true,
        validFrom: { $lte: new Date() },
        validUntil: { $gte: new Date() },
      }).session(session);

      if (promo) {
        if (promo.usageLimit && promo.usedCount >= promo.usageLimit) {
          await session.abortTransaction();
          return res.status(400).json({
            success: false,
            message: "Promo code usage limit exceeded",
          });
        }

        if (promo.minPurchase && totalPrice < promo.minPurchase) {
          await session.abortTransaction();
          return res.status(400).json({
            success: false,
            message: `Minimum purchase amount of ${promo.minPurchase} required`,
          });
        }

        if (promo.discountType === "percentage") {
          discountAmount = (totalPrice * promo.discountValue) / 100;
          if (promo.maxDiscount && discountAmount > promo.maxDiscount) {
            discountAmount = promo.maxDiscount;
          }
        } else {
          discountAmount = promo.discountValue;
        }

        finalPrice = totalPrice - discountAmount;
        if (finalPrice < 0) finalPrice = 0;

        // Increment promo usage
        promo.usedCount += 1;
        await promo.save({ session });
      } else {
        await session.abortTransaction();
        return res.status(400).json({
          success: false,
          message: "Invalid or expired promo code",
        });
      }
    }

    // Update slot availability
    experience.availableSlots[slotIndex].booked += participants;
    await experience.save({ session });

    // Generate booking reference
    const bookingReference = `BK${Date.now()}${Math.random()
      .toString(36)
      .substr(2, 5)
      .toUpperCase()}`;

    // Create booking
    const booking = new Booking({
      experienceId,
      userName,
      userEmail,
      phone,
      participants,
      selectedSlot,
      totalPrice,
      currency: experience.currency,
      promoCode: promoCode?.toUpperCase(),
      discountAmount,
      finalPrice,
      bookingReference,
    });

    await booking.save({ session });

    await session.commitTransaction();

    res.status(201).json({
      success: true,
      data: {
        bookingId: booking._id,
        bookingReference,
        totalPrice,
        discountAmount,
        finalPrice,
        currency: experience.currency,
      },
      message: "Booking confirmed successfully",
    });
  } catch (error) {
    await session.abortTransaction();
    console.error("Error creating booking:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create booking",
    });
  } finally {
    session.endSession();
  }
});

export { router as bookingRoutes };
