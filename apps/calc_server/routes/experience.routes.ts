import { Router, Request, Response } from "express";
import { Experience } from "../models/experience";

const router = Router();

// GET /experiences - Return list of experiences
router.get("/experiences", async (req: Request, res: Response) => {
  try {
    const experiences = await Experience.find({}).select(
      "title description price currency duration location images category"
    );
    res.json({
      success: true,
      data: experiences,
    });
  } catch (error) {
    console.error("Error fetching experiences:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch experiences",
    });
  }
});

// GET /experiences/:id - Return details and slot availability
router.get("/experiences/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findById(id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    // Calculate available slots
    const availableSlots = experience.availableSlots.map((slot) => ({
      date: slot.date,
      time: slot.time,
      available: slot.available - slot.booked,
    }));

    res.json({
      success: true,
      data: {
        ...experience.toObject(),
        availableSlots,
      },
    });
  } catch (error) {
    console.error("Error fetching experience:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch experience",
    });
  }
});

export { router as experienceRoutes };
