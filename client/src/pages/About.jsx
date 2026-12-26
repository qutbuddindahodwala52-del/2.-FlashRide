
import { Link } from "react-router-dom";
import {
  Zap,
  Target,
  ShieldCheck,
  Users,
  CarFront,
  Wallet,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

function About() {
  const values = [
    {
      icon: <Target size={25} />,
      title: "Freedom of Choice",
      description:
        "Passengers can compare driver offers and choose a fare that suits them.",
    },
    {
      icon: <ShieldCheck size={25} />,
      title: "Transparency",
      description:
        "Clear ride details and visible fare offers help make booking straightforward.",
    },
    {
      icon: <Users size={25} />,
      title: "Built for Everyone",
      description:
        "A platform designed to connect passengers and drivers in one place.",
    },
  ];

  const steps = [
    "Passengers create a ride request with pickup and destination details.",
    "Available drivers review the request and submit their fare offers.",
    "Passengers compare offers and select their preferred driver.",
    "The selected driver completes the journey and updates the ride status.",
  ];

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-tag">ABOUT FLASHRIDE</span>

          <h1>
            Rethinking the way
            <br />
            <span>you move.</span>
          </h1>

          <p>
            FlashRide connects passengers and drivers through a
            flexible ride booking experience where passengers
            have more control over their fare choices.
          </p>

          <Link to="/register" className="hero-primary-btn">
            Get Started <ArrowUpRight size={19} />
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-card">
            <div className="about-zap">
              <Zap size={34} fill="currentColor" />
            </div>

            <span>THE FLASHRIDE IDEA</span>

            <h2>
              Your Ride.
              <br />
              <span>Your Price.</span>
            </h2>

            <p>More choice. More flexibility. One platform.</p>

            <div className="about-visual-footer">
              <span>FLASHRIDE</span>
              <CarFront size={22} />
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="section-container">
          <span className="section-tag">OUR MISSION</span>

          <h2>
            Make every ride
            <br />
            <span>a choice, not a compromise.</span>
          </h2>

          <p>
            Our goal is to make ride booking more flexible.
            Instead of relying on a single fare, FlashRide
            allows passengers to receive offers from drivers
            and choose the one they prefer.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="section-container">
          <div className="section-heading">
            <span className="section-tag">WHAT WE STAND FOR</span>
            <h2>
              The idea behind
              <br />
              <span>FlashRide.</span>
            </h2>
          </div>

          <div className="about-values-grid">
            {values.map((value, index) => (
              <div className="about-value-card" key={index}>
                <div className="about-value-icon">
                  {value.icon}
                </div>

                <span className="about-value-number">
                  0{index + 1}
                </span>

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-process">
        <div className="section-container">
          <div className="section-heading">
            <span className="section-tag">HOW FLASHRIDE WORKS</span>
            <h2>
              Simple from
              <br />
              <span>start to finish.</span>
            </h2>
          </div>

          <div className="about-process-list">
            {steps.map((step, index) => (
              <div className="about-process-item" key={index}>
                <div className="about-process-number">
                  <CheckCircle2 size={21} />
                </div>

                <div>
                  <span>STEP 0{index + 1}</span>
                  <p>{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="about-cta-content">
          <div className="about-cta-icon">
            <Wallet size={27} />
          </div>

          <span className="section-tag">YOUR JOURNEY STARTS HERE</span>

          <h2>
            Ready to ride
            <br />
            <span>your way?</span>
          </h2>

          <p>
            Join FlashRide and experience a more flexible
            way to book your rides.
          </p>

          <Link to="/register" className="hero-primary-btn">
            Join FlashRide <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;
