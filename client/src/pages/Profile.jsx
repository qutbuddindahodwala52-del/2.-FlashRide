
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  User,
  Mail,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  CalendarDays,
  Zap,
} from "lucide-react";

import { getUserProfile } from "../services/authService";

function Profile() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchProfile = async () => {
      try {
        const data = await getUserProfile(token);
        setUser(data.user);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setMessage("Please login first.");
      setLoading(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <main className="profile-page">
        <div className="profile-loading">Loading your profile...</div>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">

        <Link to="/" className="profile-back">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {message && !user && (
          <div className="profile-message">
            {message}
            <Link to="/login">Login</Link>
          </div>
        )}

        {user && (
          <>
            <div className="profile-heading">
              <span className="section-tag">ACCOUNT SETTINGS</span>
              <h1>My <span>Profile.</span></h1>
              <p>Manage your personal information and account details.</p>
            </div>

            <div className="profile-card">

              <div className="profile-card-top">
                <div className="profile-avatar">
                  <User size={38} />
                </div>

                <div className="profile-user-info">
                  <h2>{user.name}</h2>
                  <p>{user.email}</p>
                  <span className="profile-role">
                    <ShieldCheck size={15} />
                    {user.role === "driver" ? "Driver Account" : "Passenger Account"}
                  </span>
                </div>

                <div className="profile-brand">
                  <Zap size={22} fill="currentColor" />
                  FlashRide
                </div>
              </div>

              <div className="profile-divider"></div>

              <div className="profile-details-heading">
                <h3>Personal Information</h3>
                <p>Your registered account details.</p>
              </div>

              <div className="profile-details-grid">

                <div className="profile-detail-item">
                  <div className="profile-detail-icon">
                    <User size={20} />
                  </div>
                  <div>
                    <span>Full Name</span>
                    <h4>{user.name}</h4>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <div className="profile-detail-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span>Email Address</span>
                    <h4>{user.email}</h4>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <div className="profile-detail-icon">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <span>Account Type</span>
                    <h4>
                      {user.role === "driver" ? "Driver" : "Passenger"}
                    </h4>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <div className="profile-detail-icon">
                    <CalendarDays size={20} />
                  </div>
                  <div>
                    <span>Account Status</span>
                    <h4>Active</h4>
                  </div>
                </div>

              </div>

              <div className="profile-divider"></div>

              <div className="profile-bottom">
                <div>
                  <h3>Want to leave?</h3>
                  <p>You can safely sign out of your account.</p>
                </div>

                <button
                  className="profile-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>

            </div>
          </>
        )}

      </div>
    </main>
  );
}

export default Profile;
