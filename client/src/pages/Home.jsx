
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  ShieldCheck,
  Wallet,
  MapPin,
  CarFront,
  CheckCircle2,
  Clock3,
  Star,
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: <Wallet size={25} />,
      title: "Your Price, Your Choice",
      description:
        "Compare driver offers and choose a fare that works for you.",
    },
    {
      icon: <ShieldCheck size={25} />,
      title: "Simple & Secure",
      description:
        "A straightforward ride booking experience with transparent offers.",
    },
    {
      icon: <Clock3 size={25} />,
      title: "Save Your Time",
      description:
        "Find available rides and receive offers without unnecessary hassle.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Book Your Ride",
      description:
        "Enter your pickup location, destination and preferred pickup time.",
    },
    {
      number: "02",
      title: "Receive Offers",
      description:
        "Drivers can view your ride and submit their own fare offers.",
    },
    {
      number: "03",
      title: "Choose & Go",
      description:
        "Compare offers, accept your preferred driver and enjoy your journey.",
    },
  ];

  return (
    <main className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              A smarter way to travel
            </div>

            <h1>
              Your Ride.
              <br />
              <span>Your Price.</span>
            </h1>

            <p className="hero-description">
              Don't just book a ride. Choose your price.
              Connect with drivers, receive offers and travel
              on your own terms with FlashRide.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="hero-primary-btn">
                Book Your Ride <ArrowUpRight size={19} />
              </Link>

              <Link to="/about" className="hero-secondary-btn">
                Discover FlashRide <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <ShieldCheck size={19} />
              </div>
              <p>Transparent offers. Flexible choices. Easy booking.</p>
            </div>
          </div>

          {/* RIDE PREVIEW CARD */}
          <div className="hero-visual">
            <div className="hero-glow"></div>

            <div className="ride-preview-card">
              <div className="preview-top">
                <div>
                  <span className="preview-label">YOUR NEXT JOURNEY</span>
                  <h3>Ride Overview</h3>
                </div>

                <span className="preview-status">
                  <span></span> Ready
                </span>
              </div>

              <div className="route-preview">
                <div className="route-indicators">
                  <span className="route-start"></span>
                  <span className="route-line"></span>
                  <span className="route-end"></span>
                </div>

                <div className="route-locations">
                  <div>
                    <span>Pickup Location</span>
                    <h4>Your Location</h4>
                  </div>

                  <div>
                    <span>Destination</span>
                    <h4>Where to?</h4>
                  </div>
                </div>
              </div>

              <div className="preview-divider"></div>

              <div className="preview-offer">
                <div className="offer-icon">
                  <CarFront size={23} />
                </div>

                <div className="offer-info">
                  <h4>Driver Offers</h4>
                  <p>Choose the fare that suits you</p>
                </div>

                <ArrowUpRight size={20} className="offer-arrow" />
              </div>

              <div className="preview-bottom">
                <div>
                  <Zap size={17} fill="currentColor" />
                  <span>YOUR RIDE. YOUR PRICE.</span>
                </div>
                <span>FLASHRIDE</span>
              </div>
            </div>

            <div className="floating-card floating-card-one">
              <div className="floating-icon">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <strong>Your choice</strong>
                <span>Accept your preferred offer</span>
              </div>
            </div>

            <div className="floating-card floating-card-two">
              <Star size={19} fill="currentColor" />
              <span>Flexible fares</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom-line">
          <span>MOVE SMARTER</span>
          <span>TRAVEL BETTER</span>
          <span>CHOOSE FREELY</span>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-heading">
            <span className="section-tag">WHY FLASHRIDE</span>
            <h2>
              More control.
              <br />
              <span>Less compromise.</span>
            </h2>
            <p>
              A ride booking experience built around your
              choices and convenience.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-number">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="section-container">
          <div className="how-heading">
            <span className="section-tag">THE PROCESS</span>
            <h2>
              Three steps.
              <br />
              <span>One smarter journey.</span>
            </h2>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-line"></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-icon">
            <MapPin size={28} />
          </div>

          <span className="section-tag">READY WHEN YOU ARE</span>

          <h2>
            Your next journey
            <br />
            starts <span>with a choice.</span>
          </h2>

          <p>
            Join FlashRide and experience a different way
            to book your next ride.
          </p>

          <Link to="/register" className="hero-primary-btn">
            Get Started <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
