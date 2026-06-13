const mongoose = require("mongoose");

const planSchema = new mongoose.Schema({
    planName: String,
    price: Number,
    duration: String
});

module.exports = mongoose.model("Plan", planSchema);