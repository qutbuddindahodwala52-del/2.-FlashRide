const express = require("express");
const router = express.Router();

const {
  createOffer,
  getRideOffers,
  acceptOffer,
  getMyOffers,
} = require("../controllers/offerController");

const protect = require("../middleware/authMiddleware");

// Create Driver Offer
router.post("/", protect, createOffer);

// Get Offers for a Ride
router.get("/ride/:rideId", protect, getRideOffers);

// Accept Driver Offer
router.put("/accept/:offerId", protect, acceptOffer);

// Get My Offers (Driver)
router.get("/my-offers", protect, getMyOffers);

module.exports = router;