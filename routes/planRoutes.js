const express = require("express");
const Plan = require("../models/Plan");

const router = express.Router();

router.post("/", async (req, res) => {

    const plan = new Plan(req.body);

    await plan.save();

    res.json({
        message: "Plan Added"
    });

});

router.get("/", async (req, res) => {

    const plans = await Plan.find();

    res.json(plans);

});

module.exports = router;