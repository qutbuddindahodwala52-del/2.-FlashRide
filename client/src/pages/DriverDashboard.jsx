
import { useState, useEffect } from "react";

import {
  getAvailableRides,
  getMyAcceptedRides,
  completeRide,
} from "../services/rideService";

import {
  createOffer,
  getMyOffers,
} from "../services/offerService";

import {
  CarFront,
  MapPin,
  Navigation,
  CalendarDays,
  Clock,
  RefreshCw,
  IndianRupee,
  Send,
  CheckCircle,
  Route,
  User,
  Inbox,
  Zap,
  MessageSquare,
  Trophy,
} from "lucide-react";

function DriverDashboard() {
  const [availableRides, setAvailableRides] = useState([]);
  const [acceptedRides, setAcceptedRides] = useState([]);
  const [myOffers, setMyOffers] = useState([]);

  const [fare, setFare] = useState({});
  const [message, setMessage] = useState({});
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [completingRide, setCompletingRide] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadAvailableRides = async () => {
    try {
      const data = await getAvailableRides(token);
      setAvailableRides(data.rides || []);
    } catch (error) {
      setNotice(
        error.response?.data?.message || "Failed to load available rides"
      );
    }
  };

  const loadAcceptedRides = async () => {
    try {
      const data = await getMyAcceptedRides(token);
      setAcceptedRides(data.rides || []);
    } catch (error) {
      setNotice(
        error.response?.data?.message || "Failed to load accepted rides"
      );
    }
  };

  const loadMyOffers = async () => {
    try {
      const data = await getMyOffers(token);
      setMyOffers(data.offers || []);
    } catch (error) {
      setNotice(
        error.response?.data?.message || "Failed to load my offers"
      );
    }
  };

  const loadDashboard = async () => {
    await loadAvailableRides();
    await loadAcceptedRides();
    await loadMyOffers();
  };

  useEffect(() => {
    if (token) {
      loadDashboard();
    } else {
      setNotice("Please login first");
    }
  }, []);

  const handleSubmitOffer = async (rideId) => {
    if (!fare[rideId] || Number(fare[rideId]) <= 0) {
      setNotice("Please enter a valid fare");
      return;
    }

    setLoading(true);
    setNotice("");

    try {
      const offerData = {
        rideId,
        fare: Number(fare[rideId]),
        message: message[rideId] || "",
      };

      const data = await createOffer(offerData, token);

      setNotice(data.message);

      setFare((prev) => ({
        ...prev,
        [rideId]: "",
      }));

      setMessage((prev) => ({
        ...prev,
        [rideId]: "",
      }));

      await loadMyOffers();
      await loadAvailableRides();
    } catch (error) {
      setNotice(
        error.response?.data?.message || "Failed to submit offer"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRide = async (rideId) => {
    setCompletingRide(rideId);
    setNotice("");

    try {
      const data = await completeRide(rideId, token);

      setNotice(data.message);

      await loadDashboard();
    } catch (error) {
      setNotice(
        error.response?.data?.message || "Failed to complete ride"
      );
    } finally {
      setCompletingRide("");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <main className="driver-dashboard">
      <div className="driver-dashboard-container">

        {/* Welcome Section */}
        <section className="driver-welcome">
          <div className="driver-welcome-content">
            <span className="driver-eyebrow">
              <Zap size={15} fill="currentColor" />
              DRIVER WORKSPACE
            </span>

            <h1>
              Welcome back, <span>{user?.name || "Driver"}.</span>
            </h1>

            <p>
              Find passengers, submit your best fare, and manage your rides.
            </p>
          </div>

          <div className="driver-welcome-icon">
            <CarFront size={66} />
          </div>
        </section>

        {/* Notice */}
        {notice && (
          <div className="driver-notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {/* Statistics */}
        <section className="driver-stats">

          <div className="driver-stat-card">
            <div className="driver-stat-icon">
              <Route size={22} />
            </div>
            <div>
              <p>Available Rides</p>
              <h2>{availableRides.length}</h2>
            </div>
          </div>

          <div className="driver-stat-card">
            <div className="driver-stat-icon">
              <Send size={22} />
            </div>
            <div>
              <p>My Offers</p>
              <h2>{myOffers.length}</h2>
            </div>
          </div>

          <div className="driver-stat-card">
            <div className="driver-stat-icon">
              <CarFront size={22} />
            </div>
            <div>
              <p>Accepted Rides</p>
              <h2>{acceptedRides.length}</h2>
            </div>
          </div>

        </section>

        {/* Available Rides */}
        <section className="driver-section">

          <div className="driver-section-heading">
            <div>
              <span className="driver-section-label">FIND YOUR NEXT RIDE</span>
              <h2>Available Rides</h2>
              <p>Choose a passenger request and submit your fare.</p>
            </div>

            <button
              className="driver-refresh-btn"
              onClick={loadAvailableRides}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {availableRides.length === 0 ? (
            <div className="driver-empty">
              <Inbox size={38} />
              <h3>No rides available</h3>
              <p>New passenger requests will appear here.</p>
            </div>
          ) : (
            <div className="driver-rides-grid">

              {availableRides.map((ride) => (
                <article className="driver-ride-card" key={ride._id}>

                  <div className="driver-card-top">
                    <span className="driver-status pending">
                      <span></span>
                      Open Request
                    </span>

                    <span className="driver-ride-id">
                      #{ride._id.slice(-6)}
                    </span>
                  </div>

                  <div className="driver-route">

                    <div className="driver-route-point">
                      <MapPin size={19} />
                      <div>
                        <small>PICKUP LOCATION</small>
                        <h3>{ride.pickup}</h3>
                      </div>
                    </div>

                    <div className="driver-route-line"></div>

                    <div className="driver-route-point destination">
                      <Navigation size={19} />
                      <div>
                        <small>DESTINATION</small>
                        <h3>{ride.destination}</h3>
                      </div>
                    </div>

                  </div>

                  <div className="driver-ride-details">

                    <div>
                      <User size={16} />
                      <span>{ride.user?.name || "Unknown Passenger"}</span>
                    </div>

                    <div>
                      <CalendarDays size={16} />
                      <span>{formatDate(ride.pickupTime)}</span>
                    </div>

                  </div>

                  <div className="driver-offer-form">

                    <h4>Make Your Offer</h4>

                    <div className="driver-input-group">
                      <label>Your Fare (₹)</label>
                      <div className="driver-fare-input">
                        <IndianRupee size={17} />
                        <input
                          type="number"
                          min="1"
                          placeholder="Enter your fare"
                          value={fare[ride._id] || ""}
                          onChange={(e) =>
                            setFare((prev) => ({
                              ...prev,
                              [ride._id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="driver-input-group">
                      <label>Message (Optional)</label>
                      <div className="driver-message-input">
                        <MessageSquare size={17} />
                        <input
                          type="text"
                          placeholder="Write a short message"
                          value={message[ride._id] || ""}
                          onChange={(e) =>
                            setMessage((prev) => ({
                              ...prev,
                              [ride._id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <button
                      className="driver-submit-btn"
                      onClick={() => handleSubmitOffer(ride._id)}
                      disabled={loading}
                    >
                      <Send size={17} />
                      {loading ? "Submitting..." : "Submit Offer"}
                    </button>

                  </div>

                </article>
              ))}

            </div>
          )}

        </section>

        {/* My Offers */}
        <section className="driver-section">

          <div className="driver-section-heading">
            <div>
              <span className="driver-section-label">TRACK YOUR BIDS</span>
              <h2>My Offers</h2>
              <p>Check the status of the fares you submitted.</p>
            </div>

            <button
              className="driver-refresh-btn"
              onClick={loadMyOffers}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {myOffers.length === 0 ? (
            <div className="driver-empty">
              <Send size={38} />
              <h3>No offers submitted</h3>
              <p>Your submitted offers will appear here.</p>
            </div>
          ) : (
            <div className="driver-offers-grid">

              {myOffers.map((offer) => (
                <article className="driver-offer-card" key={offer._id}>

                  <div className="driver-offer-card-top">
                    <span className={`driver-status ${offer.status}`}>
                      {offer.status}
                    </span>

                    <span className="driver-offer-amount">
                      ₹{offer.fare}
                    </span>
                  </div>

                  <h3>
                    {offer.ride?.pickup || "Ride"} →{" "}
                    {offer.ride?.destination || "Destination"}
                  </h3>

                  <div className="driver-offer-message">
                    <MessageSquare size={16} />
                    <p>{offer.message || "No message added"}</p>
                  </div>

                  <p className="driver-offer-date">
                    <Clock size={15} />
                    {offer.ride?.pickupTime
                      ? formatDate(offer.ride.pickupTime)
                      : "Date unavailable"}
                  </p>

                </article>
              ))}

            </div>
          )}

        </section>

        {/* Accepted Rides */}
        <section className="driver-section">

          <div className="driver-section-heading">
            <div>
              <span className="driver-section-label">YOUR ACTIVE BOOKINGS</span>
              <h2>Accepted Rides</h2>
              <p>Manage the rides accepted by passengers.</p>
            </div>

            <button
              className="driver-refresh-btn"
              onClick={loadAcceptedRides}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {acceptedRides.length === 0 ? (
            <div className="driver-empty">
              <CarFront size={38} />
              <h3>No accepted rides yet</h3>
              <p>When a passenger accepts your offer, it will appear here.</p>
            </div>
          ) : (
            <div className="driver-accepted-grid">

              {acceptedRides.map((ride) => (
                <article className="driver-accepted-card" key={ride._id}>

                  <div className="driver-card-top">
                    <span className="driver-status accepted">
                      <CheckCircle size={14} />
                      Accepted
                    </span>

                    <span className="driver-ride-id">
                      #{ride._id.slice(-6)}
                    </span>
                  </div>

                  <div className="driver-route">

                    <div className="driver-route-point">
                      <MapPin size={19} />
                      <div>
                        <small>PICKUP LOCATION</small>
                        <h3>{ride.pickup}</h3>
                      </div>
                    </div>

                    <div className="driver-route-line"></div>

                    <div className="driver-route-point destination">
                      <Navigation size={19} />
                      <div>
                        <small>DESTINATION</small>
                        <h3>{ride.destination}</h3>
                      </div>
                    </div>

                  </div>

                  <div className="driver-ride-details">

                    <div>
                      <User size={16} />
                      <span>{ride.user?.name || "Unknown Passenger"}</span>
                    </div>

                    <div>
                      <CalendarDays size={16} />
                      <span>{formatDate(ride.pickupTime)}</span>
                    </div>

                  </div>

                  <button
                    className="driver-complete-btn"
                    onClick={() => handleCompleteRide(ride._id)}
                    disabled={completingRide === ride._id}
                  >
                    <Trophy size={17} />
                    {completingRide === ride._id
                      ? "Completing..."
                      : "Complete Ride"}
                  </button>

                </article>
              ))}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}

export default DriverDashboard;
