const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const checkTier = require("../middleware/tierMiddleware");



// REGISTER
router.post("/register", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      message: "User registered successfully"
    });

  } catch (error) {

    console.log("REGISTER ERROR:", error);

    res.status(500).json({
      message: "Error saving user"
    });

  }

});


// LOGIN
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { userId: user._id },
      "secretkey",
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token: token
    });

  } catch (error) {

    console.log("LOGIN ERROR:", error);

    res.status(500).json({
      message: "Server error"
    });

  }

});
// UPGRADE SUBSCRIPTION
router.post("/upgrade", async (req, res) => {

  try {

    const { email, tier } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    user.tier = tier;

    await user.save();

    res.json({
      message: "Subscription upgraded successfully",
      tier: tier
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});
// PREMIUM CONTENT
router.post("/premium-content", checkTier("premium"), (req, res) =>  {

  res.json({
    message: "Welcome to Premium Content "
  });

});
// ADMIN - VIEW ALL USERS
router.get("/admin/users", async (req, res) => {

  try {

    const users = await User.find({}, {
      name:1,
      email:1,
      tier:1
    });

    res.json(users);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:"Server error"
    });

  }

});


module.exports = router;