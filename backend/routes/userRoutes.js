const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST - register user
router.post("/register", async (req, res) => {
  try {
    console.log(req.body); // DEBUG LINE

    const user = new User(req.body);
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET - fetch users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error("FETCH ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
