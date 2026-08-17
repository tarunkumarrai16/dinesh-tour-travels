import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">

          <a href="#home" className="footer-logo">

            <div className="footer-logo-icon">
              <img src="/dinesh-tour-car.svg" alt="" />
            </div>

            <div>
              <strong>Dinesh</strong>
              <span>Tour & Travels</span>
            </div>

          </a>

          <p>
            Reliable tour, travel and transportation services
            originating from Noida–Delhi, with booking solutions
            across India.
          </p>

          <div className="footer-socials">

            <a
              href="https://wa.me/919999767429"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              WA
            </a>

            <a
              href="mailto:dineshrai249@gmail.com"
              aria-label="Email"
            >
              @
            </a>

          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#offers">Offers</a>
          <a href="#reviews">Reviews</a>

        </div>

        {/* Services */}
        <div className="footer-column">

          <h3>Our Services</h3>

          <a href="#services">Car Rental & Cab</a>
          <a href="#packages">Tour & Travel</a>
          <a href="#corporate">
            Corporate Transportation
          </a>
          <a href="#services">
            Family & Group Travel
          </a>

        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">

          <h3>Contact Us</h3>

          <a href="tel:+917838627009">
            📞 +91 78386 27009
          </a>

          <a href="tel:+919999767429">
            📞 +91 99997 67429
          </a>

          <a
            href="https://wa.me/919999767429"
            target="_blank"
            rel="noreferrer"
          >
            💬 WhatsApp: +91 99997 67429
          </a>

          <a href="mailto:dineshrai249@gmail.com">
            ✉️ dineshrai249@gmail.com
          </a>

          <span>
            📍 Noida–Delhi, India
          </span>

        </div>

      </div>

      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © {currentYear} Dinesh Tour & Travels. All rights reserved.
          </p>

          <p>
            Travel Across India 🇮🇳
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;