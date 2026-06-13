const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {

    const user = new User(req.body);

    await user.save();

    res.json({
        message: "User Registered"
    });
});

module.exports = router;
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if(user && user.password === password){
        res.json({
            message: "Login Success",
            role: user.role
        });
    }
    else{
        res.json({
            message: "Invalid User"
        });
    }

});