import { BaseApp } from "../../shared/baseApp";
import { DatabaseManager } from "../../shared/dbManager";
import { calcConfig } from "./config";
import { experienceRoutes } from "./routes/experience.routes";
import { bookingRoutes } from "./routes/booking.routes";
import { promoRoutes } from "./routes/promo.routes";
import { allowedOrigins } from "./config";

// Initialize database
const db = DatabaseManager.getInstance(calcConfig);

// Initialize app with calc-specific configuration
const app = new BaseApp({
  serviceName: "BookIt Booking Service",
  config: calcConfig,
  enableSessions: false,
  enableFileUpload: false,
  enableQueues: false,
  customRateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
  },
  customCors: {
    origin: allowedOrigins,
    credentials: true,
    optionsSuccessStatus: 200,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
  },
});

// Setup routes
app.addRoutes("/api", experienceRoutes);
app.addRoutes("/api", bookingRoutes);
app.addRoutes("/api", promoRoutes);
app.initializeErrorHandling();

// Start server
async function startServer() {
  await app.start(db, calcConfig.PORT);
}

startServer();

process.on("SIGTERM", () => app.shutdown(db));
process.on("SIGINT", () => app.shutdown(db));
