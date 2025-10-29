"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  Calendar,
  Users,
  MapPin,
  Clock,
  Mail,
  Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Booking {
  _id: string;
  experienceId: {
    _id: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    duration: string;
    location: string;
    images: string[];
    category: string;
  };
  date: string;
  participants: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  totalAmount: number;
  currency: string;
  status: string;
  bookingReference: string;
  createdAt: string;
}

interface ResultCardProps {
  booking: Booking;
}

export const ResultCard = ({ booking }: ResultCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <Card className="overflow-hidden">
        <CardHeader className="bg-green-50 dark:bg-green-950/20">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2">
              <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <CardTitle className="text-green-800 dark:text-green-200">
                Booking Confirmed!
              </CardTitle>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                Your experience has been successfully booked
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Booking Reference */}
          <div className="text-center">
            <Badge variant="outline" className="text-lg px-4 py-2 font-mono">
              Booking #{booking.bookingReference}
            </Badge>
          </div>

          <Separator />

          {/* Experience Details */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">
              {booking.experienceId.title}
            </h3>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(booking.date)}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>
                  {booking.participants} participant
                  {booking.participants > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{booking.experienceId.location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{booking.experienceId.duration}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <span className="font-medium">Total Amount</span>
              <span className="text-2xl font-bold text-primary">
                {booking.currency} {booking.totalAmount.toFixed(2)}
              </span>
            </div>
          </div>

          <Separator />

          {/* Customer Details */}
          <div className="space-y-3">
            <h4 className="font-semibold">Booking Details</h4>
            <div className="grid gap-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-medium min-w-20">Name:</span>
                <span>{booking.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{booking.customerEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{booking.customerPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium min-w-20">Booked on:</span>
                <span>
                  {formatDate(booking.createdAt)} at{" "}
                  {formatTime(booking.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="font-medium">Status</span>
            <Badge
              variant={booking.status === "confirmed" ? "default" : "secondary"}
            >
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1">
              Download Receipt
            </Button>
            <Button variant="outline" className="flex-1">
              Add to Calendar
            </Button>
          </div>

          {/* Important Notes */}
          <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Important Information
            </h4>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>
                • A confirmation email has been sent to your email address
              </li>
              <li>• Please arrive 15 minutes before your scheduled time</li>
              <li>• Bring a valid ID for verification</li>
              <li>• Contact us if you need to make changes to your booking</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
