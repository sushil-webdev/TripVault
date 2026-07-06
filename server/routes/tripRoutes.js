const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip,
} = require("../controllers/tripController");

// Add New Trip
router.post("/", authMiddleware, addTrip);

// Get All Trips
router.get("/", authMiddleware, getTrips);

// Get Single Trip
router.get("/:id", authMiddleware, getTripById);

// Update Trip
router.put("/:id", authMiddleware, updateTrip);

// Delete Trip
router.delete("/:id", authMiddleware, deleteTrip);

module.exports = router;