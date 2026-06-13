const express = require("express");
const Subscription =
require("../models/Subscription");

const router = express.Router();

router.post("/", async (req, res) => {

    const sub =
    new Subscription(req.body);

    await sub.save();

    res.json({
        message: "Subscribed"
    });

});

module.exports = router;