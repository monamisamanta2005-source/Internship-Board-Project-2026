
const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150
    },
    company: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    location: {
        type: String,
        trim: true,
        maxlength: 100
    },
    stipend: {
        type: String,
        trim: true,
        maxlength: 50
    },
    description: {
        type: String,
        trim: true,
        maxlength: 2000
    }
}, {
    timestamps: true
});

const Internship = mongoose.model(
    "Internship",
    internshipSchema
);

module.exports = Internship;
