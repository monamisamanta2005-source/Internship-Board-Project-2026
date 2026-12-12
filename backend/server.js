
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const Internship = require("./Internship");

const app = express();

app.use(cors());
app.use(express.json());
// Get all internships
app.get("/api/internships", async (req, res) => {
    try {
        const internships = await Internship.find();
        res.json(internships);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add new internship
app.post("/api/internships", async (req, res) => {
    try {
        const internship = new Internship(req.body);
        const savedInternship = await internship.save();
        res.status(201).json(savedInternship);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB Connected!");
        console.log("Database:", mongoose.connection.name);
        console.log("Host:", mongoose.connection.host);

        const status = await mongoose.connection.db.admin().command({
            connectionStatus: 1
        });

        console.log("Authenticated users:", status.authInfo.authenticatedUsers);
        console.log("Authenticated roles:", status.authInfo.authenticatedUserRoles);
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
