"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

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

interface ExperienceCardProps {
  experience: Experience;
}

export const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Link href={`/experience/${experience._id}`}>
        <Card className="group overflow-hidden border-border transition-all hover:shadow-lg hover:shadow-primary/10">
          <div className="relative aspect-4/3 overflow-hidden">
            <Image
              src={experience.images[0]}
              alt={experience.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <Badge className="absolute right-3 top-3 bg-background/90 text-foreground backdrop-blur">
              {experience.category}
            </Badge>
          </div>
          <CardContent className="p-4">
            <div className="mb-2 flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold leading-tight line-clamp-2 mb-1">
                  {experience.title}
                </h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="line-clamp-1">{experience.location}</span>
                </div>
              </div>
            </div>

            <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{experience.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-foreground">4.8</span>
                <span>(120)</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-3">
              <div>
                <span className="text-xs text-muted-foreground">From</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-primary">
                    {experience.currency} {experience.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / person
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};
