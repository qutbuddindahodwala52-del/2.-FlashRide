
import { useState, useEffect } from "react";

import {
  createRide,
  getMyRides,
  cancelRide,
  getRideHistory,
} from "../services/rideService";

import {
  getRideOffers,
  acceptOffer,
} from "../services/offerService";

import {
  MapPin,
  Navigation,
  CalendarDays,
  CarFront,
  Clock,
  RefreshCw,
  XCircle,
  CheckCircle,
  IndianRupee,
  History,
  Route,
  Zap,
  ArrowRight,
  User,
  Inbox,
} from "lucide-react";

function UserDashboard() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const [rides, setRides] = useState([]);
  const [offers, setOffers] = useState([]);
  const [history, setHistory] = useState([]);

  const [selectedRideId, setSelectedRideId] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const loadMyRides = async () => {
    try {
      const data = await getMyRides(token);
      setRides(data.rides);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load rides"
      );
    }
  };

  const loadHistory = async () => {
    try {
      const data = await getRideHistory(token);
      setHistory(data.rides);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load history"
      );
    }
  };

  useEffect(() => {
    if (token) {
      loadMyRides();
      loadHistory();
    } else {
      setMessage("Please login first");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const rideData = {
        pickup,
        destination,
        pickupTime,
      };

      const data = await createRide(rideData, token);

      setMessage(data.message);

      setPickup("");
      setDestination("");
      setPickupTime("");

      await loadMyRides();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Ride booking failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleViewOffers = async (rideId) => {
    try {
      setMessage("");

      const data = await getRideOffers(rideId, token);

      setOffers(data.offers);
      setSelectedRideId(rideId);

      if (data.offers.length === 0) {
        setMessage("No driver offers yet");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load offers"
      );
    }
  };

  const handleAcceptOffer = async (offerId) => {
    try {
      setMessage("");

      const data = await acceptOffer(offerId, token);

      setMessage(data.message);

      setOffers([]);
      setSelectedRideId("");

      await loadMyRides();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to accept offer"
      );
    }
  };

  const handleCancelRide = async (rideId) => {
    try {
      setMessage("");

      const data = await cancelRide(rideId, token);

      setMessage(data.message);

      await loadMyRides();
      await loadHistory();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to cancel ride"
      );
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const pendingRides = rides.filter(
    (ride) => ride.status === "pending"
  ).length;

  const completedRides = history.filter(
    (ride) => ride.status === "completed"
  ).length;

  return (
    <main className="user-dashboard">

      <div className="dashboard-container">

        {/* HEADER */}

        <section className="dashboard-welcome">

          <div>
            <span className="section-tag">
              PASSENGER DASHBOARD
            </span>

            <h1>
              Welcome to <span>FlashRide.</span>
            </h1>

            <p>
              Book your journey, compare driver offers and travel
              on your own terms.
            </p>
          </div>

          <div className="dashboard-welcome-icon">
            <Zap size={35} fill="currentColor" />
          </div>

        </section>

        {/* MESSAGE */}

        {message && (
          <div className="dashboard-message">
            <span>{message}</span>

            <button onClick={() => setMessage("")}>
              <XCircle size={18} />
            </button>
          </div>
        )}

        {/* STATISTICS */}

        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <div className="stat-icon">
              <CarFront size={22} />
            </div>

            <div>
              <span>Total Rides</span>
              <h2>{rides.length + history.length}</h2>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon">
              <Clock size={22} />
            </div>

            <div>
              <span>Pending Rides</span>
              <h2>{pendingRides}</h2>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon">
              <CheckCircle size={22} />
            </div>

            <div>
              <span>Completed Rides</span>
              <h2>{completedRides}</h2>
            </div>
          </div>

        </section>

        {/* BOOK RIDE */}

        <section className="book-ride-section">

          <div className="dashboard-section-heading">
            <div>
              <span className="section-tag">NEW JOURNEY</span>
              <h2>Book Your Ride</h2>
              <p>Where would you like to go today?</p>
            </div>

            <div className="section-heading-icon">
              <Route size={25} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="book-ride-form">

            <div className="ride-form-grid">

              <div className="ride-input-group">
                <label>
                  <MapPin size={17} />
                  Pickup Location
                </label>

                <input
                  type="text"
                  placeholder="Enter pickup location"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  required
                />
              </div>

              <div className="ride-input-group">
                <label>
                  <Navigation size={17} />
                  Destination
                </label>

                <input
                  type="text"
                  placeholder="Enter destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                />
              </div>

              <div className="ride-input-group">
                <label>
                  <CalendarDays size={17} />
                  Pickup Date & Time
                </label>

                <input
                  type="datetime-local"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  min={new Date(
                    Date.now() - new Date().getTimezoneOffset() * 60000
                  ).toISOString().slice(0, 16)}
                  required
                />
              </div>

            </div>

            <div className="book-ride-bottom">

              <p>
                <Zap size={16} />
                Your Ride. Your Price.
              </p>

              <button
                type="submit"
                className="book-ride-button"
                disabled={loading}
              >
                {loading ? "Booking..." : "Book My Ride"}
                <ArrowRight size={18} />
              </button>

            </div>

          </form>

        </section>

        {/* MY RIDES */}

        <section className="dashboard-list-section">

          <div className="dashboard-section-heading">

            <div>
              <span className="section-tag">YOUR JOURNEYS</span>
              <h2>My Rides</h2>
              <p>Track and manage your bookings.</p>
            </div>

            <button
              className="refresh-button"
              onClick={loadMyRides}
            >
              <RefreshCw size={16} />
              Refresh
            </button>

          </div>

          {rides.length === 0 ? (

            <div className="dashboard-empty">
              <Inbox size={35} />
              <h3>No rides yet</h3>
              <p>Book your first ride to get started.</p>
            </div>

          ) : (

            <div className="dashboard-ride-grid">

              {rides.map((ride) => (

                <div className="dashboard-ride-card" key={ride._id}>

                  <div className="ride-card-top">
                    <span className="ride-card-label">
                      <CarFront size={16} />
                      RIDE BOOKING
                    </span>

                    <span className={`ride-status ${ride.status}`}>
                      {ride.status}
                    </span>
                  </div>

                  <div className="ride-route">

                    <div className="route-point">
                      <span className="route-dot pickup-dot"></span>

                      <div>
                        <span>FROM</span>
                        <h3>{ride.pickup}</h3>
                      </div>
                    </div>

                    <div className="route-line"></div>

                    <div className="route-point">
                      <span className="route-dot destination-dot"></span>

                      <div>
                        <span>TO</span>
                        <h3>{ride.destination}</h3>
                      </div>
                    </div>

                  </div>

                  <div className="ride-card-time">
                    <CalendarDays size={17} />
                    <span>{formatDate(ride.pickupTime)}</span>
                  </div>

                  <div className="ride-card-actions">

                    {ride.status === "pending" && (
                      <>
                        <button
                          className="ride-offers-button"
                          onClick={() => handleViewOffers(ride._id)}
                        >
                          View Offers
                          <ArrowRight size={16} />
                        </button>

                        <button
                          className="ride-cancel-button"
                          onClick={() => handleCancelRide(ride._id)}
                        >
                          <XCircle size={16} />
                          Cancel
                        </button>
                      </>
                    )}

                    {ride.status === "accepted" && (
                      <button
                        className="ride-cancel-button"
                        onClick={() => handleCancelRide(ride._id)}
                      >
                        <XCircle size={16} />
                        Cancel Ride
                      </button>
                    )}

                    {ride.status === "completed" && (
                      <span className="ride-completed-label">
                        <CheckCircle size={17} />
                        Completed
                      </span>
                    )}

                    {ride.status === "cancelled" && (
                      <span className="ride-cancelled-label">
                        Cancelled
                      </span>
                    )}

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

        {/* DRIVER OFFERS */}

        {selectedRideId && (

          <section className="dashboard-list-section offers-section">

            <div className="dashboard-section-heading">
              <div>
                <span className="section-tag">DRIVER RESPONSES</span>
                <h2>Driver Offers</h2>
                <p>Compare fares and choose your driver.</p>
              </div>

              <button
                className="close-offers-button"
                onClick={() => {
                  setSelectedRideId("");
                  setOffers([]);
                }}
              >
                <XCircle size={17} />
                Close
              </button>
            </div>

            {offers.length === 0 ? (

              <div className="dashboard-empty">
                <Inbox size={35} />
                <h3>No offers available</h3>
                <p>Drivers haven't submitted offers for this ride yet.</p>
              </div>

            ) : (

              <div className="dashboard-offer-grid">

                {offers.map((offer) => (

                  <div className="dashboard-offer-card" key={offer._id}>

                    <div className="offer-driver">
                      <div className="offer-driver-avatar">
                        <User size={23} />
                      </div>

                      <div>
                        <h3>{offer.driver?.name || "Driver"}</h3>
                        <span>FlashRide Driver</span>
                      </div>
                    </div>

                    <div className="offer-fare">
                      <span>Driver's Fare</span>

                      <h2>
                        <IndianRupee size={22} />
                        {offer.fare}
                      </h2>
                    </div>

                    <div className="offer-message">
                      <span>Driver Message</span>
                      <p>{offer.message || "No message provided."}</p>
                    </div>

                    <span className={`ride-status ${offer.status}`}>
                      {offer.status}
                    </span>

                    {offer.status === "pending" && (
                      <button
                        className="accept-offer-button"
                        onClick={() => handleAcceptOffer(offer._id)}
                      >
                        <CheckCircle size={17} />
                        Accept This Offer
                      </button>
                    )}

                  </div>

                ))}

              </div>

            )}

          </section>

        )}

        {/* RIDE HISTORY */}

        <section className="dashboard-list-section">

          <div className="dashboard-section-heading">

            <div>
              <span className="section-tag">PAST JOURNEYS</span>
              <h2>Ride History</h2>
              <p>Your completed and cancelled rides.</p>
            </div>

            <button
              className="refresh-button"
              onClick={loadHistory}
            >
              <RefreshCw size={16} />
              Refresh
            </button>

          </div>

          {history.length === 0 ? (

            <div className="dashboard-empty">
              <History size={35} />
              <h3>No ride history</h3>
              <p>Your completed and cancelled rides will appear here.</p>
            </div>

          ) : (

            <div className="dashboard-history-list">

              {history.map((ride) => (

                <div className="history-card" key={ride._id}>

                  <div className="history-icon">
                    <CarFront size={22} />
                  </div>

                  <div className="history-route">
                    <h3>
                      {ride.pickup}
                      <ArrowRight size={16} />
                      {ride.destination}
                    </h3>

                    <p>
                      <CalendarDays size={15} />
                      {formatDate(ride.pickupTime)}
                    </p>

                    <p>
                      <User size={15} />
                      Driver: {ride.driver?.name || "Not assigned"}
                    </p>
                  </div>

                  <span className={`ride-status ${ride.status}`}>
                    {ride.status}
                  </span>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>

    </main>
  );
}

export default UserDashboard;
