
import { Link } from "react-router-dom";
import { Zap, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">
                <Zap size={21} fill="currentColor" />
              </span>

              <span>
                Flash<span>Ride</span>
              </span>
            </Link>

            <p>
              Your ride. Your price. A smarter and more
              flexible way to travel.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/register">Get Started</Link>
          </div>

          <div className="footer-links">
            <h3>Account</h3>
            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
          </div>

          <div className="footer-cta">
            <span>READY TO MOVE?</span>
            <h3>Your next ride starts here.</h3>

            <Link to="/register">
              Join FlashRide <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} FlashRide. All rights reserved.
          </p>

          <span className="footer-credit">
            Crafted by <strong>Qutbuddin</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
