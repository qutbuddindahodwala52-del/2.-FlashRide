
const Offer = require("../models/Offer");
const Ride = require("../models/Ride");

// Create Driver Offer
const createOffer = async (req, res) => {
  try {
    const { rideId, fare, message } = req.body;

    if (!rideId || !fare) {
      return res.status(400).json({
        success: false,
        message: "Ride ID and fare are required",
      });
    }

    if (!Number.isFinite(Number(fare)) || Number(fare) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid fare",
      });
    }

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    if (ride.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "This ride is no longer available",
      });
    }

    if (ride.user.toString() === req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot offer on your own ride",
      });
    }

    if (req.user.role !== "driver") {
      return res.status(403).json({
        success: false,
        message: "Only drivers can submit offers",
      });
    }

    const existingOffer = await Offer.findOne({
      ride: rideId,
      driver: req.user.id,
    });

    if (existingOffer) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted an offer",
      });
    }

    const offer = await Offer.create({
      ride: rideId,
      driver: req.user.id,
      fare: Number(fare),
      message: message || "",
    });

    res.status(201).json({
      success: true,
      message: "Offer submitted successfully!",
      offer,
    });
  } catch (error) {
    console.log("Create Offer Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to submit offer",
    });
  }
};

// Get Offers for a Ride
const getRideOffers = async (req, res) => {
  try {
    const { rideId } = req.params;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    // Only ride owner can see offers
    if (ride.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view these offers",
      });
    }

    const offers = await Offer.find({
      ride: rideId,
    })
      .populate("driver", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: offers.length,
      offers,
    });
  } catch (error) {
    console.log("Get Ride Offers Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch offers",
    });
  }
};
// Accept Driver Offer
const acceptOffer = async (req, res) => {
  try {
    const { offerId } = req.params;

    const offer = await Offer.findById(offerId);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found",
      });
    }

    const ride = await Ride.findById(offer.ride);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    // Only ride owner can accept
    if (ride.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Only ride owner can accept this offer",
      });
    }

    if (ride.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Ride is no longer available",
      });
    }

    if (offer.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "This offer is no longer available",
      });
    }

    // Accept selected offer
    offer.status = "accepted";
    await offer.save();

    // Reject other offers
    await Offer.updateMany(
      {
        ride: offer.ride,
        _id: { $ne: offer._id },
      },
      {
        status: "rejected",
      }
    );

    // Update ride
    ride.driver = offer.driver;
    ride.status = "accepted";
    await ride.save();

    res.status(200).json({
      success: true,
      message: "Driver offer accepted successfully!",
      ride,
      offer,
    });
  } catch (error) {
    console.log("Accept Offer Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to accept offer",
    });
  }
};
// Get My Offers (Driver)
const getMyOffers = async (req, res) => {
  try {
    if (req.user.role !== "driver") {
      return res.status(403).json({
        success: false,
        message: "Only drivers can access their offers",
      });
    }

    const offers = await Offer.find({
      driver: req.user.id,
    })
      .populate("ride")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: offers.length,
      offers,
    });
  } catch (error) {
    console.log("My Offers Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch your offers",
    });
  }
};

module.exports = {
  createOffer,
  getRideOffers,
  acceptOffer,
  getMyOffers,
};