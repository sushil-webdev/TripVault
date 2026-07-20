const Trip = require("../models/Trip");
const cloudinary = require("../config/cloudinary");

// Add New Trip
exports.addTrip = async (req, res) => {
  try {
    let imageUrl = "";

    // Agar image upload hui hai
    if (req.file) {
      imageUrl = req.file.path;
    }

    const {
      title,
      destination,
      startDate,
      endDate,
      budget,
      description,
      rating,
    } = req.body;

    const newTrip = new Trip({
      user: req.user.id,
      title,
      destination,
      startDate,
      endDate,
      budget,
      description,
      rating,
      image: imageUrl,
    });

    await newTrip.save();

    res.status(201).json({
      message: "Trip added successfully",
      trip: newTrip,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Get All Trips of Logged-in User
exports.getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json(trips);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Get Single Trip
exports.getTripById = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    res.status(200).json(trip);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


// Update Trip
// Update Trip
// Update Trip
exports.updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    let imageUrl = trip.image;

    // Agar nayi image upload hui hai
    if (req.file) {
      imageUrl = req.file.path;
    }

    const updatedTrip = await Trip.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        title: req.body.title,
        destination: req.body.destination,
        startDate: req.body.startDate,
        endDate: req.body.endDate,
        budget: req.body.budget,
        description: req.body.description,
        rating: req.body.rating,
        image: imageUrl,
        favorite: req.body.favorite,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "Trip updated successfully",
      trip: updatedTrip,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Delete Trip
exports.deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    await Trip.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Trip deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Toggle Favorite

exports.toggleFavorite = async (req, res) => {
  console.log("❤️ Favorite API Hit");
  try {
    const trip = await Trip.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    trip.favorite = !trip.favorite;

    console.log("Favorite =", trip.favorite);

    await trip.save();

    const checkTrip = await Trip.findById(req.params.id);
    console.log("Saved in DB:", checkTrip.favorite);

    res.status(200).json({
      message: "Favorite updated successfully",
      trip,
    });

  } catch (error) {   
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};