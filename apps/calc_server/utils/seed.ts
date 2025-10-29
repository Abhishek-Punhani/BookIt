import mongoose from "mongoose";
import { Experience } from "../models/experience";
import { Promo } from "../models/promo";
import dotenv from "dotenv";

dotenv.config();
const sampleExperiences = [
  {
    title: "Mountain Hiking Adventure",
    description:
      "Embark on an exhilarating hiking journey through breathtaking mountain trails. Experience stunning vistas, fresh mountain air, and the thrill of conquering peaks. Perfect for nature lovers and adventure seekers.",
    price: 89,
    currency: "USD",
    duration: "4 hours",
    location: "Rocky Mountains, Colorado",
    images: [
      "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1000",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1000",
    ],
    category: "Adventure",
    maxParticipants: 12,
    availableSlots: [
      {
        date: new Date("2025-11-01"),
        time: "09:00",
        available: 8,
        booked: 0,
      },
      {
        date: new Date("2025-11-01"),
        time: "14:00",
        available: 10,
        booked: 0,
      },
      {
        date: new Date("2025-11-02"),
        time: "09:00",
        available: 12,
        booked: 0,
      },
    ],
  },
  {
    title: "City Food Tour",
    description:
      "Discover the culinary delights of the city with our expert food tour. Visit local markets, try authentic street food, and learn about the rich food culture from passionate local guides.",
    price: 65,
    currency: "USD",
    duration: "3 hours",
    location: "Downtown Manhattan, NYC",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000",
    ],
    category: "Cultural",
    maxParticipants: 8,
    availableSlots: [
      {
        date: new Date("2025-11-03"),
        time: "11:00",
        available: 6,
        booked: 0,
      },
      {
        date: new Date("2025-11-03"),
        time: "15:00",
        available: 8,
        booked: 0,
      },
      {
        date: new Date("2025-11-04"),
        time: "11:00",
        available: 8,
        booked: 0,
      },
    ],
  },
  {
    title: "Wine Tasting Experience",
    description:
      "Indulge in a sophisticated wine tasting experience at a renowned vineyard. Learn about different grape varieties, wine-making processes, and pair wines with gourmet cheeses and chocolates.",
    price: 120,
    currency: "USD",
    duration: "2.5 hours",
    location: "Napa Valley, California",
    images: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000",
      "https://images.unsplash.com/photo-1474722883778-792e7990302f?q=80&w=1000",
    ],
    category: "Cultural",
    maxParticipants: 10,
    availableSlots: [
      {
        date: new Date("2025-11-05"),
        time: "13:00",
        available: 8,
        booked: 0,
      },
      {
        date: new Date("2025-11-05"),
        time: "16:00",
        available: 10,
        booked: 0,
      },
      {
        date: new Date("2025-11-06"),
        time: "13:00",
        available: 10,
        booked: 0,
      },
    ],
  },
  {
    title: "Photography Workshop",
    description:
      "Master the art of photography with professional photographers. Learn composition, lighting techniques, and post-processing skills. Perfect for beginners and intermediate photographers.",
    price: 95,
    currency: "USD",
    duration: "5 hours",
    location: "Golden Gate Park, San Francisco",
    images: [
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1000",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1000",
    ],
    category: "Educational",
    maxParticipants: 6,
    availableSlots: [
      {
        date: new Date("2025-11-07"),
        time: "10:00",
        available: 4,
        booked: 0,
      },
      {
        date: new Date("2025-11-08"),
        time: "10:00",
        available: 6,
        booked: 0,
      },
    ],
  },
];

const samplePromos = [
  {
    code: "SAVE10",
    discountType: "percentage",
    discountValue: 10,
    maxDiscount: 50,
    minPurchase: 50,
    usageLimit: 100,
    validFrom: new Date("2025-10-01"),
    validUntil: new Date("2025-12-31"),
    description: "Save 10% on all experiences (max $50 off)",
  },
  {
    code: "FLAT100",
    discountType: "fixed",
    discountValue: 100,
    minPurchase: 200,
    usageLimit: 50,
    validFrom: new Date("2025-10-01"),
    validUntil: new Date("2025-12-31"),
    description: "Get $100 off on orders over $200",
  },
  {
    code: "WELCOME20",
    discountType: "percentage",
    discountValue: 20,
    maxDiscount: 40,
    usageLimit: 200,
    validFrom: new Date("2025-10-01"),
    validUntil: new Date("2025-12-31"),
    description: "20% off for new customers (max $40 off)",
  },
];

async function seedDatabase() {
  try {
    console.log("🌱 Seeding database...");

    // Clear existing data
    await Experience.deleteMany({});
    await Promo.deleteMany({});

    // Insert sample experiences
    await Experience.insertMany(sampleExperiences);
    console.log(`✅ Inserted ${sampleExperiences.length} experiences`);

    // Insert sample promos
    await Promo.insertMany(samplePromos);
    console.log(`✅ Inserted ${samplePromos.length} promo codes`);

    console.log("🎉 Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  } finally {
    mongoose.connection.close();
  }
}

// Run seeder if called directly
if (require.main === module) {
  const mongoUri = process.env.DB_URL || "mongodb://localhost:27017/bookit";
  mongoose
    .connect(mongoUri)
    .then(() => {
      console.log("📦 Connected to MongoDB");
      seedDatabase();
    })
    .catch((error) => {
      console.error("❌ Failed to connect to MongoDB:", error);
    });
}

export { seedDatabase };
