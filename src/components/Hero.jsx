import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            Noida–Delhi Based
            <span className="badge-divider">•</span>
            🇮🇳 All India Booking
          </div>

          <h1>
            Your Journey,
            <span> Our Responsibility.</span>
          </h1>

          <p className="hero-description">
            Explore India with <strong>Dinesh Tour & Travels</strong>.
            Reliable tour, travel and car services originating from
            Noida–Delhi, with bookings available across India.
          </p>

          {/* QUICK TRUST */}
          <div className="hero-trust-row">

            <div className="hero-trust-item">
              <span>✓</span>
              <div>
                <strong>10+ Years</strong>
                <small>Corporate Experience</small>
              </div>
            </div>

            <div className="hero-trust-item">
              <span>✓</span>
              <div>
                <strong>All India</strong>
                <small>Travel Services</small>
              </div>
            </div>

          </div>

          {/* OFFER */}
          <div className="hero-offer">

            <div className="offer-icon">
              🎁
            </div>

            <div className="offer-content">
              <div className="offer-title-row">
                <strong>Special Offers for You</strong>
                <span>NEW & REPEAT CUSTOMERS</span>
              </div>

              <p>
                Exciting deals and travel offers for our valued customers.
              </p>
            </div>

          </div>

          {/* CTA BUTTONS */}
          <div className="hero-buttons">

            <a
              href="#packages"
              className="hero-primary-btn"
            >
              Explore Services
              <span>→</span>
            </a>

            <a
              href="https://wa.me/919999767429"
              target="_blank"
              rel="noreferrer"
              className="hero-whatsapp-btn"
            >
              <span className="whatsapp-icon">💬</span>
              WhatsApp Us
            </a>

          </div>

          {/* BOTTOM TRUST POINTS */}
          <div className="hero-features">

            <div className="hero-feature">
              <span>✓</span>
              <p>Easy Direct Booking</p>
            </div>

            <div className="hero-feature">
              <span>✓</span>
              <p>Comfortable Vehicles</p>
            </div>

            <div className="hero-feature">
              <span>✓</span>
              <p>Corporate Services</p>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image-wrapper">

          <div className="hero-image">

            <div className="image-overlay"></div>

            <div className="image-content">

              <span>
                TRAVEL WITH CONFIDENCE
              </span>

              <h2>
                Discover More.
                <br />
                Travel Better.
              </h2>

            </div>

          </div>

          {/* FLOATING CARD */}
          <div className="hero-floating-card">

            <div className="floating-icon">
              🚗
            </div>

            <div>
              <strong>Comfortable Travel</strong>
              <p>Reliable & convenient rides</p>
            </div>

            <div className="floating-check">
              ✓
            </div>

          </div>

          {/* EXPERIENCE CARD */}
          <div className="hero-experience-card">

            <strong>10+</strong>

            <div>
              <span>Years of</span>
              <span>Travel Experience</span>
            </div>

          </div>

        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#services"
        className="hero-scroll"
        aria-label="Scroll to services"
      >
        <span>Explore</span>
        <span className="scroll-arrow">↓</span>
      </a>

    </section>
  );
}

export default Hero;