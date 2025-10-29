"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Users, CreditCard, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Experience {
  _id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  duration: string;
  location: string;
  images: string[];
  category: string;
}

interface BookingFormProps {
  experience: Experience;
}

export const BookingForm = ({ experience }: BookingFormProps) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    date: "",
    participants: 1,
    name: "",
    email: "",
    phone: "",
    promoCode: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleParticipantsChange = (change: number) => {
    setFormData((prev) => ({
      ...prev,
      participants: Math.max(1, prev.participants + change),
    }));
  };

  const validatePromoCode = async () => {
    if (!formData.promoCode) return;

    try {
      const response = await fetch(`/api/promo/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: formData.promoCode }),
      });

      if (response.ok) {
        const data = await response.json();
        setPromoDiscount(data.discount);
        toast.success(`Promo code applied! ${data.discount}% discount`);
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "Invalid promo code");
        setPromoDiscount(0);
      }
    } catch (error) {
      console.error("Error validating promo code:", error);
      toast.error("Failed to validate promo code");
      setPromoDiscount(0);
    }
  };

  const calculateTotal = () => {
    const subtotal = experience.price * formData.participants;
    const discount = subtotal * (promoDiscount / 100);
    return subtotal - discount;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const bookingData = {
        experienceId: experience._id,
        date: formData.date,
        participants: formData.participants,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        promoCode: formData.promoCode || undefined,
        totalAmount: calculateTotal(),
        currency: experience.currency,
      };

      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        const result = await response.json();
        router.push(`/result?bookingId=${result.bookingId}`);
      } else {
        toast.error("Booking failed. Please try again.");
      }
    } catch (error) {
      console.error("Error creating booking:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Complete Your Booking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Date Selection */}
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Select Date
              </Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleInputChange}
                required
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            {/* Participants */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Number of Participants
              </Label>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleParticipantsChange(-1)}
                  disabled={formData.participants <= 1}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">
                  {formData.participants}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleParticipantsChange(1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Personal Information */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder="Enter your phone number"
              />
            </div>

            {/* Promo Code */}
            <div className="space-y-2">
              <Label htmlFor="promoCode">Promo Code (Optional)</Label>
              <div className="flex gap-2">
                <Input
                  id="promoCode"
                  name="promoCode"
                  value={formData.promoCode}
                  onChange={handleInputChange}
                  placeholder="Enter promo code"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={validatePromoCode}
                  disabled={!formData.promoCode}
                >
                  Apply
                </Button>
              </div>
              {promoDiscount > 0 && (
                <Badge variant="secondary" className="text-green-600">
                  {promoDiscount}% discount applied!
                </Badge>
              )}
            </div>

            {/* Price Summary */}
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{experience.title}</span>
                    <span>
                      {experience.currency} {experience.price} ×{" "}
                      {formData.participants}
                    </span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({promoDiscount}%)</span>
                      <span>
                        -{experience.currency}{" "}
                        {(
                          (experience.price *
                            formData.participants *
                            promoDiscount) /
                          100
                        ).toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>
                      {experience.currency} {calculateTotal().toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Complete Booking
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
