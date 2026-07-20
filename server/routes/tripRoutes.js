 

const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  addTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  toggleFavorite,
} = require("../controllers/tripController");

// Add New Trip
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  addTrip
);

// Get All Trips
router.get("/", authMiddleware, getTrips);

// Get Single Trip
router.get("/:id", authMiddleware, getTripById);

// Update Trip
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateTrip
);


// Toggle Favorite
router.patch(
  "/favorite/:id",
  authMiddleware,
  toggleFavorite
);


// Delete Trip
router.delete("/:id", authMiddleware, deleteTrip);

module.exports = router;