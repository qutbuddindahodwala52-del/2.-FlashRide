
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Zap,
  Mail,
  Lock,
  ArrowUpRight,
  ShieldCheck,
  CarFront,
} from "lucide-react";

import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const data = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setEmail("");
      setPassword("");

      if (data.user.role === "driver") {
        navigate("/driver-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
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
            <span className="section-tag">WELCOME TO FLASHRIDE</span>

            <h1>
              Your journey.
              <br />
              <span>Your choice.</span>
            </h1>

            <p>
              Sign in and experience a smarter way to book
              rides, compare offers and travel on your terms.
            </p>

            <div className="auth-benefits">
              <div>
                <ShieldCheck size={21} />
                <span>Simple and secure access</span>
              </div>

              <div>
                <CarFront size={21} />
                <span>Flexible ride booking</span>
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

            <span className="auth-small-heading">YOUR ACCOUNT</span>

            <h2>Welcome back</h2>

            <p className="auth-subtitle">
              Enter your details to access your account.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">

              <div className="auth-input-group">
                <label htmlFor="login-email">Email Address</label>

                <div className="auth-input-wrapper">
                  <Mail size={19} />

                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="login-password">Password</label>

                <div className="auth-input-wrapper">
                  <Lock size={19} />

                  <input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {message && (
                <div className="auth-error">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
                {!loading && <ArrowUpRight size={19} />}
              </button>

            </form>

            <div className="auth-switch">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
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

export default Login;
