const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
    userId: String,
    planId: String,
    startDate: Date,
    endDate: Date
});

module.exports = mongoose.model(
    "Subscription",
    subscriptionSchema
);