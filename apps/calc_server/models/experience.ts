import mongoose, { Schema, Document } from "mongoose";

export interface IExperience extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string;
  price: number;
  currency: string;
  duration: string; // e.g., "2 hours"
  location: string;
  images: string[]; // URLs to images
  category: string; // e.g., "Adventure", "Cultural"
  maxParticipants: number;
  availableSlots: {
    date: Date;
    time: string;
    available: number;
    booked: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    duration: { type: String, required: true },
    location: { type: String, required: true },
    images: [{ type: String }],
    category: { type: String, required: true },
    maxParticipants: { type: Number, required: true },
    availableSlots: [
      {
        date: { type: Date, required: true },
        time: { type: String, required: true },
        available: { type: Number, required: true },
        booked: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

export const Experience = mongoose.model<IExperience>(
  "Experience",
  ExperienceSchema
);
