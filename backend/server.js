
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

require("dotenv").config();

const Internship = require("./Internship");
const Application = require("./Application");

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", limiter);

// Get all internships
app.get("/api/internships", async (req, res) => {
    try {
        const internships = await Internship.find();
        res.json(internships);
    } catch (error) {
        res.status(500).json({
            message: "Failed to load internships"
        });
    }
});

// Add new internship
app.post("/api/internships", async (req, res) => {
    try {
        const { title, company, location, description } = req.body;

        if (
            typeof title !== "string" ||
            typeof company !== "string" ||
            !title.trim() ||
            !company.trim()
        ) {
            return res.status(400).json({
                message: "Valid title and company are required"
            });
        }

        const internship = new Internship({
            title: title.trim(),
            company: company.trim(),
            location,
            description
        });

        const savedInternship = await internship.save();

        res.status(201).json(savedInternship);

    } catch (error) {
        res.status(400).json({
            message: "Unable to add internship"
        });
    }
});

// Submit Internship Application
app.post("/api/applications", async (req, res) => {
    try {
        const { internshipTitle, studentName, email, phone } = req.body;

        // Server-side validation
        if (
            typeof internshipTitle !== "string" ||
            typeof studentName !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            !internshipTitle.trim() ||
            !studentName.trim() ||
            !email.trim() ||
            !phone.trim()
        ) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email."
            });
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            return res.status(400).json({
                message: "Phone number must be 10 digits."
            });
        }

        const application = new Application({
            internshipTitle: internshipTitle.trim(),
            studentName: studentName.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim()
        });

        await application.save();

        res.status(201).json({
            message: "Application submitted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit application."
        });
    }
});


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected!");
        console.log("Database:", mongoose.connection.name);
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Internship Board Backend!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

