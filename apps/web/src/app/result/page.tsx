"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Home, RefreshCw, XCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ResultCard } from "@/components/ResultCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

export default function Result() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const bookingId = searchParams.get("bookingId");

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooking = async () => {
      if (status === "success" && bookingId) {
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/bookings/${bookingId}`
          );
          const data = await response.json();
          if (data.success) {
            setBooking(data.data);
          } else {
            setError("Booking not found");
          }
        } catch (err) {
          console.error("Error fetching booking:", err);
          setError("Failed to load booking details");
        }
      } else if (status === "error") {
        const errorMsg = localStorage.getItem("bookingError") || "Booking failed";
        setError(errorMsg);
      }
      setLoading(false);
    };

    fetchBooking();
  }, [status, bookingId]);

  const handleNewBooking = () => {
    localStorage.removeItem("bookingData");
    localStorage.removeItem("bookingResult");
    localStorage.removeItem("bookingError");
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading result...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (status === "success" && booking) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <ResultCard booking={booking} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-8"
          >
            <Button onClick={handleNewBooking} size="lg">
              <Home className="mr-2 h-4 w-4" />
              Book Another Experience
            </Button>
          </motion.div>
        </main>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-950/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <CardTitle className="text-red-800 dark:text-red-200">
                  Booking Failed
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">{error}</p>
                <div className="space-y-2">
                  <Button onClick={handleNewBooking} className="w-full">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Again
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/")}
                    className="w-full"
                  >
                    <Home className="mr-2 h-4 w-4" />
                    Back to Home
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="text-6xl mb-4">🤔</div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Invalid Result
            </h2>
            <p className="text-muted-foreground mb-4">
              Something went wrong. Please try booking again.
            </p>
            <Button onClick={handleNewBooking}>
              <Home className="mr-2 h-4 w-4" />
              Go to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
