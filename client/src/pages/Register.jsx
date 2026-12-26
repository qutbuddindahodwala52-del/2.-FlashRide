
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  User,
  Mail,
  Lock,
  CarFront,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import { registerUser } from "../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const data = await registerUser(formData);

      setSuccess(true);
      setMessage(data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "user",
      });
    } catch (error) {
      setSuccess(false);
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">

        <div className="auth-left">
          <div className="auth-left-content">
            <span className="section-tag">JOIN FLASHRIDE</span>

            <h1>
              Start your
              <br />
              <span>journey today.</span>
            </h1>

            <p>
              Create your account and experience a smarter
              way to connect passengers and drivers.
            </p>

            <div className="auth-benefits">
              <div>
                <ShieldCheck size={21} />
                <span>Simple and secure registration</span>
              </div>

              <div>
                <CarFront size={21} />
                <span>Register as a passenger or driver</span>
              </div>

              <div>
                <Zap size={21} />
                <span>Your ride. Your price.</span>
              </div>
            </div>
          </div>

          <div className="auth-left-footer">
            <span>FLASHRIDE</span>
            <span>MOVE SMARTER.</span>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-wrapper">

            <Link to="/" className="auth-mobile-logo">
              <Zap size={21} fill="currentColor" />
              Flash<span>Ride</span>
            </Link>

            <span className="auth-small-heading">
              CREATE YOUR ACCOUNT
            </span>

            <h2>Join FlashRide</h2>

            <p className="auth-subtitle">
              Fill in your details to get started.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">

              <div className="auth-input-group">
                <label htmlFor="register-name">Full Name</label>

                <div className="auth-input-wrapper">
                  <User size={19} />

                  <input
                    id="register-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="register-email">Email Address</label>

                <div className="auth-input-wrapper">
                  <Mail size={19} />

                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="register-password">Password</label>

                <div className="auth-input-wrapper">
                  <Lock size={19} />

                  <input
                    id="register-password"
                    type="password"
                    name="password"
                    placeholder="Minimum 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="register-role">Account Type</label>

                <div className="auth-input-wrapper">
                  <CarFront size={19} />

                  <select
                    id="register-role"
                    name="role"
                    className="auth-select"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="user">Ride User</option>
                    <option value="driver">Driver</option>
                  </select>
                </div>
              </div>

              {message && (
                <div className={success ? "auth-success" : "auth-error"}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowUpRight size={19} />}
              </button>

            </form>

            <div className="auth-switch">
              Already have an account?
              <Link to="/login"> Login</Link>
            </div>

            <div className="auth-security">
              <ShieldCheck size={16} />
              <span>Your account information is protected.</span>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}

export default Register;
