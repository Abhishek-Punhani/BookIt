import mongoose, { Schema, Document } from "mongoose";

export interface IPromo extends Document {
  _id: mongoose.Types.ObjectId;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  maxDiscount?: number; // For percentage discounts
  minPurchase?: number; // Minimum purchase amount
  usageLimit?: number;
  usedCount: number;
  validFrom: Date;
  validUntil: Date;
  isActive: boolean;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PromoSchema: Schema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true,
    },
    discountValue: { type: Number, required: true, min: 0 },
    maxDiscount: { type: Number, min: 0 },
    minPurchase: { type: Number, min: 0 },
    usageLimit: { type: Number, min: 1 },
    usedCount: { type: Number, default: 0 },
    validFrom: { type: Date, required: true },
    validUntil: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
    description: { type: String },
  },
  { timestamps: true }
);

// Index for efficient lookup
PromoSchema.index({ code: 1 });
PromoSchema.index({ isActive: 1, validUntil: 1 });

export const Promo = mongoose.model<IPromo>("Promo", PromoSchema);
