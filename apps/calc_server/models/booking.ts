import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  _id: mongoose.Types.ObjectId;
  experienceId: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  phone?: string;
  participants: number;
  selectedSlot: {
    date: Date;
    time: string;
  };
  totalPrice: number;
  currency: string;
  promoCode?: string;
  discountAmount: number;
  finalPrice: number;
  status: "confirmed" | "cancelled" | "pending";
  bookingReference: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    experienceId: {
      type: Schema.Types.ObjectId,
      ref: "Experience",
      required: true,
    },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    phone: { type: String },
    participants: { type: Number, required: true, min: 1 },
    selectedSlot: {
      date: { type: Date, required: true },
      time: { type: String, required: true },
    },
    totalPrice: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    promoCode: { type: String },
    discountAmount: { type: Number, default: 0 },
    finalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["confirmed", "cancelled", "pending"],
      default: "confirmed",
    },
    bookingReference: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

// Index for efficient queries
BookingSchema.index({ experienceId: 1, "selectedSlot.date": 1 });
BookingSchema.index({ userEmail: 1 });
BookingSchema.index({ bookingReference: 1 });

export const Booking = mongoose.model<IBooking>("Booking", BookingSchema);
