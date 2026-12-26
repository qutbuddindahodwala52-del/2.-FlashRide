
const Ride = require("../models/Ride");

// Create Ride
const createRide = async (req, res) => {
  try {
    const { pickup, destination, pickupTime } = req.body;

    if (!pickup || !destination || !pickupTime) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const ride = await Ride.create({
      user: req.user.id,
      pickup,
      destination,
      pickupTime,
    });

    res.status(201).json({
      success: true,
      message: "Ride booked successfully!",
      ride,
    });
  } catch (error) {
    console.log("Ride Booking Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Ride booking failed",
    });
  }
};



// Get My Rides
const getMyRides = async (req, res) => {
  try {
    const rides = await Ride.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rides.length,
      rides,
    });
  } catch (error) {
    console.log("Get My Rides Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch rides",
    });
  }
};



// Get Available Rides
const getAvailableRides = async (req, res) => {
  try {
    const rides = await Ride.find({
      status: "pending",
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rides.length,
      rides,
    });
  } catch (error) {
    console.log("Available Rides Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch available rides",
    });
  }
};

// Get My Accepted Rides (Driver)
const getMyAcceptedRides = async (req, res) => {
  try {
    if (req.user.role !== "driver") {
      return res.status(403).json({
        success: false,
        message: "Only drivers can access accepted rides",
      });
    }

    const rides = await Ride.find({
      driver: req.user.id,
      status: "accepted",
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rides.length,
      rides,
    });
  } catch (error) {
    console.log("Accepted Rides Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch accepted rides",
    });
  }
};

// Complete Ride (Driver)
const completeRide = async (req, res) => {
  try {
    const { rideId } = req.params;

    if (req.user.role !== "driver") {
      return res.status(403).json({
        success: false,
        message: "Only drivers can complete rides",
      });
    }

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    if (ride.driver.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this ride",
      });
    }

    if (ride.status !== "accepted") {
      return res.status(400).json({
        success: false,
        message: "Only accepted rides can be completed",
      });
    }

    ride.status = "completed";
    await ride.save();

    res.status(200).json({
      success: true,
      message: "Ride completed successfully!",
      ride,
    });
  } catch (error) {
    console.log("Complete Ride Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to complete ride",
    });
  }
};
// Cancel Ride (User)
const cancelRide = async (req, res) => {
  try {
    const { rideId } = req.params;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    // Only ride owner can cancel
    if (ride.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel this ride",
      });
    }

    // Only pending or accepted rides can be cancelled
    if (!["pending", "accepted"].includes(ride.status)) {
      return res.status(400).json({
        success: false,
        message: "This ride cannot be cancelled",
      });
    }

    ride.status = "cancelled";
    await ride.save();

    res.status(200).json({
      success: true,
      message: "Ride cancelled successfully!",
      ride,
    });
  } catch (error) {
    console.log("Cancel Ride Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to cancel ride",
    });
  }
};

// Get Ride History
const getRideHistory = async (req, res) => {
  try {
    const rides = await Ride.find({
      user: req.user.id,
      status: { $in: ["completed", "cancelled"] },
    })
      .populate("driver", "name email")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: rides.length,
      rides,
    });
  } catch (error) {
    console.log("Ride History Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch ride history",
    });
  }
};
// Get My Completed Rides (Driver)
const getMyCompletedRides = async (req, res) => {
  try {
    if (req.user.role !== "driver") {
      return res.status(403).json({
        success: false,
        message: "Only drivers can access completed rides",
      });
    }

    const rides = await Ride.find({
      driver: req.user.id,
      status: "completed",
    })
      .populate("user", "name email")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: rides.length,
      rides,
    });
  } catch (error) {
    console.log("Driver Completed Rides Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch completed rides",
    });
  }
};

module.exports = {
  createRide,
  getMyRides,
  getAvailableRides,
  getMyAcceptedRides,
  completeRide,
  cancelRide,
  getRideHistory,
  getMyCompletedRides,
};
