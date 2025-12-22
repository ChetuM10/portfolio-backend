import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import corsOptions from "./config/cors.js";
import { globalLimiter } from "./config/rateLimiter.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { responseTime, metrics } from "./middleware/responseTime.js";
import logger from "./utils/logger.js";

// Route imports
import authRoutes from "./routes/auth.routes.js";
import aboutRoutes from "./routes/about.routes.js";
import skillRoutes from "./routes/skill.routes.js";
import projectRoutes from "./routes/project.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import experienceRoutes from "./routes/experience.routes.js";
import testimonialRoutes from "./routes/testimonial.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import uploadRoutes from "./routes/upload.routes.js";

const app = express();

// Connect to MongoDB
connectDB();

// Security Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }, // Allow images from Cloudinary
  })
);

// CORS
app.use(cors(corsOptions));

// Request logging and response time tracking
app.use(requestLogger);
app.use(responseTime);

// Rate Limiting
app.use("/api", globalLimiter);

// Body Parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Root welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio CMS API",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      about: "/api/about",
      projects: "/api/projects",
      blogs: "/api/blogs",
      contact: "/api/contact",
    },
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/upload", uploadRoutes);

// Health check endpoint (enhanced)
app.get("/api/health", async (req, res) => {
  const dbStatus =
    mongoose.connection.readyState === 1 ? "connected" : "disconnected";
  const memoryUsage = process.memoryUsage();
  const responseTimeStats = metrics.getStats();

  const healthStatus = dbStatus === "connected" ? "healthy" : "unhealthy";
  const statusCode = dbStatus === "connected" ? 200 : 503;

  res.status(statusCode).json({
    success: dbStatus === "connected",
    status: healthStatus,
    uptime: metrics.getUptime(),
    database: dbStatus,
    memory: {
      used: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
      total: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
    },
    responseTime: {
      avg: responseTimeStats.avg,
      p95: responseTimeStats.p95,
      p99: responseTimeStats.p99,
      samples: responseTimeStats.count,
    },
  });
});

// Metrics endpoint
app.get("/api/metrics", (req, res) => {
  const metricsData = metrics.getMetrics();
  res.json({
    success: true,
    data: metricsData,
  });
});

// 404 handler
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(
    `Server running on port ${PORT} in ${
      process.env.NODE_ENV || "development"
    } mode`
  );
});
