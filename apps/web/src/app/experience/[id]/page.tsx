"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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
  maxParticipants: number;
  availableSlots: {
    date: string;
    time: string;
    available: number;
  }[];
}

interface SelectedSlot {
  date: string;
  time: string;
}

export default function ExperienceDetails() {
  const params = useParams();
  const router = useRouter();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [participants, setParticipants] = useState(1);

  useEffect(() => {
    if (params.id) {
      fetchExperience(params.id as string);
    }
  }, [params.id]);

  const fetchExperience = async (id: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/experiences/${id}`
      );
      const data = await response.json();
      if (data.success) {
        setExperience(data.data);
      } else {
        setError("Experience not found");
      }
    } catch {
      setError("Failed to load experience");
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = () => {
    if (!selectedSlot) {
      alert("Please select a date and time");
      return;
    }

    // Store booking data in localStorage for checkout
    const bookingData = {
      experienceId: experience!._id,
      experience: experience,
      selectedSlot,
      participants,
    };
    localStorage.setItem("bookingData", JSON.stringify(bookingData));

    router.push("/checkout");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading experience...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-6xl mb-4">😔</div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                {error || "Experience not found"}
              </h2>
              <Button onClick={() => router.push("/")} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const availableDates = [
    ...new Set(experience.availableSlots.map((slot) => slot.date)),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Button
            onClick={() => router.back()}
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to experiences
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            {experience.images.length > 0 ? (
              experience.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="aspect-video bg-muted rounded-lg overflow-hidden"
                >
                  <Image
                    src={image}
                    alt={`${experience.title} ${index + 1}`}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))
            ) : (
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-muted-foreground">No images available</div>
              </div>
            )}
          </motion.div>

          {/* Details and Booking */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <Badge className="mb-2">{experience.category}</Badge>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {experience.title}
                  </h1>
                  <div className="flex items-center gap-1 text-muted-foreground mb-4">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-foreground">4.8</span>
                    <span>(120 reviews)</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">
                    {experience.currency} {experience.price}
                  </div>
                  <div className="text-sm text-muted-foreground">per person</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">{experience.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{experience.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">Max {experience.maxParticipants}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold mb-3">About this experience</h3>
              <p className="text-muted-foreground leading-relaxed">
                {experience.description}
              </p>
            </div>

            <Separator />

            {/* Date Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Select Date & Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableDates.map((date) => (
                    <div key={date} className="space-y-2">
                      <h4 className="font-medium">
                        {new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {experience.availableSlots
                          .filter((slot) => slot.date === date)
                          .map((slot) => (
                            <Button
                              key={`${slot.date}-${slot.time}`}
                              onClick={() =>
                                setSelectedSlot({
                                  date: slot.date,
                                  time: slot.time,
                                })
                              }
                              disabled={slot.available === 0}
                              variant={
                                selectedSlot?.date === slot.date &&
                                selectedSlot?.time === slot.time
                                  ? "default"
                                  : "outline"
                              }
                              size="sm"
                              className="justify-start"
                            >
                              {slot.time} ({slot.available} left)
                            </Button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Participants */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Number of Participants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <select
                  value={participants}
                  onChange={(e) => setParticipants(Number(e.target.value))}
                  className="w-full p-2 border border-border rounded-md bg-background"
                >
                  {Array.from(
                    { length: Math.min(experience.maxParticipants, 10) },
                    (_, i) => i + 1
                  ).map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </CardContent>
            </Card>

            {/* Total Price */}
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-primary">
                    {experience.currency} {experience.price * participants}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Book Now Button */}
            <Button
              onClick={handleBooking}
              disabled={!selectedSlot}
              className="w-full"
              size="lg"
            >
              {selectedSlot ? "Proceed to Checkout" : "Select Date & Time"}
            </Button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
