const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register User
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    console.log("✅ User Registered:", newUser.email);

    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Login User
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("\n========== LOGIN REQUEST ==========");
    console.log("📧 Email Entered:", email);

    // Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      console.log("❌ User NOT Found");
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    console.log("✅ User Found");
    console.log("Stored Hash:", user.password);

    // Match password
    const isMatch = await bcrypt.compare(password, user.password);

    console.log("Password Entered:", password);
    console.log("Password Match:", isMatch);

    if (!isMatch) {
      console.log("❌ Password Incorrect");
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    console.log("✅ Login Successful");

    // Create JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};