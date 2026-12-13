
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

require("dotenv").config();

const Internship = require("./Internship");
const Application = require("./Application");

const { requestId } = require("./src/request-id");
const { createLogger, requestLogger } = require("./src/logger");
const { healthRouter } = require("./src/health");

const logger = createLogger({
  level: process.env.LOG_LEVEL || "info"
});

function createApp(db, options = {}) {
  const appLogger = options.logger || logger;
  const app = express();

  app.disable("x-powered-by");

  // Middleware
  app.use(requestId());
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: "10kb" }));

  // Health checks
  app.use("/api", healthRouter(db));

  // Request logging
  app.use(requestLogger(appLogger));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false
  });

  app.use("/api", limiter);

  // Home route
  app.get("/", (req, res) => {
    res.send("Internship Board API is running");
  });

  // Get all internships
  app.get("/api/internships", async (req, res) => {
    try {
      const internships = await Internship.find();
      res.json(internships);
    } catch (error) {
      appLogger.error("Failed to fetch internships");
      res.status(500).json({
        success: false,
        error: "Failed to fetch internships"
      });
    }
  });

  // Add new internship
  app.post("/api/internships", async (req, res) => {
    try {
      const { title, company, location, stipend, description } = req.body;

      if (!title || !company) {
        return res.status(400).json({
          success: false,
          error: "Title and company are required"
        });
      }

      const internship = new Internship({
        title,
        company,
        location,
        stipend,
        description
      });

      await internship.save();

      res.status(201).json({
        success: true,
        data: internship
      });
    } catch (error) {
      appLogger.error("Failed to create internship");
      res.status(500).json({
        success: false,
        error: "Failed to create internship"
      });
    }
  });

  // Submit application
  app.post("/api/applications", async (req, res) => {
    try {
      const application = new Application(req.body);
      await application.save();

      res.status(201).json({
        success: true,
        data: application
      });
    } catch (error) {
      appLogger.error("Failed to submit application");
      res.status(500).json({
        success: false,
        error: "Failed to submit application"
      });
    }
  });

  return app;
}

const app = createApp(mongoose.connection);

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      logger.info("MongoDB connected");
    })
    .catch(() => {
      logger.error("MongoDB connection failed");
    });

  app.listen(PORT, () => {
    logger.info("Server started", { port: PORT });
  });
}

module.exports = { createApp };
