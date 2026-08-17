import "./BookingProcess.css";

const steps = [
  {
    number: "01",
    icon: "💬",
    title: "Tell Us Your Requirement",
    description:
      "Share your destination, travel dates, number of passengers and vehicle requirements with us.",
  },
  {
    number: "02",
    icon: "📞",
    title: "Discuss & Get a Quote",
    description:
      "Our team will discuss your requirements and provide the most suitable travel option.",
  },
  {
    number: "03",
    icon: "✅",
    title: "Confirm Your Booking",
    description:
      "Once everything is finalized, your booking is confirmed and you're ready to travel.",
  },
];

function BookingProcess() {
  return (
    <section className="booking-process-section" id="booking">
      <div className="booking-process-container">

        <div className="section-heading booking-process-heading">
          <span className="section-label">
            SIMPLE BOOKING PROCESS
          </span>

          <h2>
            Booking Made
            <span> Easy.</span>
          </h2>

          <p>
            No complicated forms or lengthy processes. Get in touch with us
            directly and let us take care of the rest.
          </p>
        </div>

        <div className="booking-steps">

          {steps.map((step, index) => (
            <div
              className="booking-step-wrapper"
              key={step.number}
            >

              <div className="booking-step">

                <div className="booking-step-number">
                  {step.number}
                </div>

                <div className="booking-step-icon">
                  {step.icon}
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>

              {index < steps.length - 1 && (
                <div className="booking-connector">
                  →
                </div>
              )}

            </div>
          ))}

        </div>

        <div className="booking-direct">

          <div>
            <span>READY TO BOOK?</span>

            <h3>
              Start your journey with us.
            </h3>

            <p>
              Contact us through WhatsApp, call or email and share your
              travel requirements.
            </p>
          </div>

          <div className="booking-direct-buttons">

            <a
              href="tel:+917838627009"
              className="booking-call-button"
            >
              📞 Call Us
            </a>

            <a
              href="https://wa.me/919999767429"
              target="_blank"
              rel="noreferrer"
              className="booking-whatsapp-button"
            >
              💬 WhatsApp
            </a>

            <a
              href="mailto:dineshrai249@gmail.com"
              className="booking-email-button"
            >
              ✉️ Email
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default BookingProcess;