const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
    title: String,
    company: String,
    location: String,
    stipend: String,
    description: String
});

const Internship = mongoose.model("Internship", internshipSchema);

module.exports = Internship;