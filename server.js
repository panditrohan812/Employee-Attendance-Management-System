const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const auth = require("./middleware/auth");
const Faculty = require("./models/Faculty");
const Attendance = require("./models/Attendance");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

// Home Route

app.get("/", (req, res) => {
  res.send("Employee Attendance Management System API is Running");
});

// Faculty Registration API

app.post("/api/faculty/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check all fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // Check existing faculty
    const existingFaculty = await Faculty.findOne({ email });

    if (existingFaculty) {
      return res.status(400).json({
        message: "Faculty already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new faculty
    const newFaculty = new Faculty({
      name: name,
      email: email,
      password: hashedPassword,
    });

    // Save faculty
    await newFaculty.save();

    res.status(201).json({
      message: "Faculty registered successfully",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Faculty already registered",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
});

// Faculty Login API

app.post("/api/faculty/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check email and password
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find faculty by email
    const faculty = await Faculty.findOne({ email });

    if (!faculty) {
      return res.status(404).json({
        message: "Faculty not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, faculty.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      {
        id: faculty._id,
        email: faculty.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    // Send response
    res.status(200).json({
      message: "Login successful",
      token: token,
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Protected Profile API

app.get("/api/faculty/profile", auth, (req, res) => {
  res.status(200).json({
    message: "Access granted",
    faculty: req.faculty,
  });
});

// Mark Attendance API

app.post("/api/attendance/mark", auth, async (req, res) => {
  try {
    const { status } = req.body;

    // Check attendance status
    if (status && !["Present", "Absent"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Present or Absent",
      });
    }

    // Get today's date in India
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    // Check existing attendance
    const existingAttendance = await Attendance.findOne({
      facultyId: req.faculty.id,
      date: today,
    });

    if (existingAttendance) {
      return res.status(400).json({
        message: "Attendance already marked for today",
      });
    }

    // Create attendance
    const attendance = new Attendance({
      facultyId: req.faculty.id,
      date: today,
      status: status || "Present",
    });

    // Save attendance
    await attendance.save();

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance: attendance,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Attendance already marked for today",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
});

// Get Today's Attendance API

app.get("/api/attendance/today", auth, async (req, res) => {
  try {
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    const attendance = await Attendance.find({
      facultyId: req.faculty.id,
      date: today,
    }).populate("facultyId", "name email");

    res.status(200).json({
      message: "Today's attendance fetched successfully",
      date: today,
      attendance: attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Date-Based Attendance API

app.get("/api/attendance/date/:date", auth, async (req, res) => {
  try {
    // Get date from URL
    const selectedDate = req.params.date;

    // Validate date format
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate) ||
      !Number.isFinite(Date.parse(selectedDate)) ||
      new Date(selectedDate).toISOString().slice(0, 10) !== selectedDate
    ) {
      return res.status(400).json({
        message: "Invalid date format. Use YYYY-MM-DD",
      });
    }

    // Find attendance by date and faculty
    const attendance = await Attendance.find({
      facultyId: req.faculty.id,
      date: selectedDate,
    }).populate("facultyId", "name email");

    res.status(200).json({
      message: "Attendance fetched successfully",
      date: selectedDate,
      attendance: attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// MongoDB Connection and Server Start

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });
