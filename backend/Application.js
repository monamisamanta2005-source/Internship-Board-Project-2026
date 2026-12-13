
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    internshipTitle: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150
    },
    studentName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ]
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        match: [
            /^\+?[0-9]{10,15}$/,
            "Please enter a valid phone number"
        ]
    }
}, {
    timestamps: true
});

const Application = mongoose.model(
    "Application",
    applicationSchema
);

module.exports = Application;
