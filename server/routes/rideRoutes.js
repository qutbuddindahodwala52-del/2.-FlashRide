const express = require("express");
const router = express.Router();

const {
  createRide,
  getMyRides,
  getAvailableRides,
  getMyAcceptedRides,
  completeRide,
  cancelRide,
  getRideHistory,
  getMyCompletedRides,
} = require("../controllers/rideController");

const protect = require("../middleware/authMiddleware");

// Create Ride
router.post("/", protect, createRide);

// Get My Rides
router.get("/my-rides", protect, getMyRides);

// Get Available Rides
router.get("/available", protect, getAvailableRides);

// Get My Accepted Rides
router.get("/accepted", protect, getMyAcceptedRides);

// Complete Ride
router.put("/complete/:rideId", protect, completeRide);

// Cancel Ride
router.put("/cancel/:rideId", protect, cancelRide);

// Get Ride History
router.get("/history", protect, getRideHistory);

// Get My Completed Rides (Driver)
router.get("/completed", protect, getMyCompletedRides);

module.exports = router;