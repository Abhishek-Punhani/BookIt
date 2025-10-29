"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ExperienceCard } from "@/components/ExperienceCard";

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

export default function Home() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/experiences`,
          {
            cache: "no-store",
          }
        );
        const data = await res.json();
        setExperiences(data.success ? data.data : []);
      } catch (error) {
        console.error("Failed to fetch experiences:", error);
        setExperiences([]);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-16 mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Discover Amazing
            <span className="text-primary block">Travel Experiences</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Book unforgettable adventures and create memories that last a
            lifetime. Explore the world with our curated collection of unique
            experiences.
          </p>
        </motion.section>

        {/* Experiences Grid */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Featured Experiences
            </h2>
            <p className="text-muted-foreground">
              Choose from our handpicked selection of amazing adventures
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-muted animate-pulse rounded-lg h-96"></div>
                </motion.div>
              ))}
            </div>
          ) : experiences.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ExperienceCard experience={experience} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🏔️</div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">
                No experiences available
              </h3>
              <p className="text-muted-foreground">
                Check back later for amazing travel experiences!
              </p>
            </motion.div>
          )}
        </motion.section>
      </main>
    </div>
  );
}
