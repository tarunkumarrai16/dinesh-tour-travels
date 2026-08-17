import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="section-heading contact-heading">
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Ready to
            <span> Travel?</span>
          </h2>

          <p>
            Tell us what you need and we'll help you plan your journey.
            Bookings are available from Noida–Delhi for travel across India.
          </p>
        </div>

        <div className="contact-grid">

          {/* Contact Information */}
          <div className="contact-info">

            <div className="contact-info-heading">
              <span>CONTACT US</span>

              <h3>
                Let's plan your journey together.
              </h3>

              <p>
                Whether you're planning a family trip, an outstation journey
                or need vehicles for your company, we're here to help.
              </p>
            </div>

            <div className="contact-details">

              <a
                href="tel:+917838627009"
                className="contact-detail"
              >
                <div className="contact-detail-icon">
                  📞
                </div>

                <div>
                  <span>CALL US</span>
                  <strong>+91 78386 27009</strong>
                </div>
              </a>

              <a
                href="tel:+919999767429"
                className="contact-detail"
              >
                <div className="contact-detail-icon">
                  📞
                </div>

                <div>
                  <span>CALL US</span>
                  <strong>+91 99997 67429</strong>
                </div>
              </a>

              <a
                href="https://wa.me/919999767429"
                target="_blank"
                rel="noreferrer"
                className="contact-detail"
              >
                <div className="contact-detail-icon">
                  💬
                </div>

                <div>
                  <span>WHATSAPP</span>
                  <strong>+91 99997 67429</strong>
                </div>
              </a>

              <a
                href="mailto:dineshrai249@gmail.com"
                className="contact-detail"
              >
                <div className="contact-detail-icon">
                  ✉️
                </div>

                <div>
                  <span>EMAIL</span>
                  <strong>dineshrai249@gmail.com</strong>
                </div>
              </a>

            </div>

          </div>

          {/* Booking Card */}
          <div className="booking-card">

            <div className="booking-card-icon">
              🚗
            </div>

            <span className="booking-card-label">
              BOOKING ENQUIRY
            </span>

            <h3>
              Tell us about your trip.
            </h3>

            <p>
              Contact us with your destination, travel dates, number of
              passengers and any specific requirements.
            </p>

            <div className="booking-requirements">

              <div>
                <span>📍</span>
                <p>Destination</p>
              </div>

              <div>
                <span>📅</span>
                <p>Travel Dates</p>
              </div>

              <div>
                <span>👥</span>
                <p>Passengers</p>
              </div>

              <div>
                <span>🚘</span>
                <p>Vehicle Requirement</p>
              </div>

            </div>

            <div className="booking-card-buttons">

              <a
                href="https://wa.me/919999767429"
                target="_blank"
                rel="noreferrer"
                className="booking-card-whatsapp"
              >
                💬 Book on WhatsApp
              </a>

              <a
                href="tel:+917838627009"
                className="booking-card-call"
              >
                📞 Call for Booking
              </a>

            </div>

          </div>

        </div>

        <div className="india-booking-note">
          <span>🇮🇳</span>

          <div>
            <strong>Serving customers across India</strong>

            <p>
              Our travel services mainly originate from Noida–Delhi,
              with bookings and travel solutions available across India.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;