import "./WhyChooseUs.css";

const reasons = [
  {
    icon: "🤝",
    title: "Trusted & Reliable",
    description:
      "We focus on dependable service and a smooth travel experience for every customer.",
  },
  {
    icon: "🇮🇳",
    title: "All India Booking",
    description:
      "Our services originate from Noida–Delhi, while customers can book travel services across India.",
  },
  {
    icon: "🚗",
    title: "Comfortable Travel",
    description:
      "Choose suitable vehicles for local travel, outstation journeys, family trips and business requirements.",
  },
  {
    icon: "💬",
    title: "Easy Direct Booking",
    description:
      "No complicated booking process. Contact us directly through WhatsApp, phone or email.",
  },
  {
    icon: "⭐",
    title: "Customer Focused",
    description:
      "We value long-term relationships and aim to make every journey comfortable and hassle-free.",
  },
  {
    icon: "🏢",
    title: "Corporate Experience",
    description:
      "Years of experience providing vehicle services to established corporate clients.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        <div className="section-heading why-heading">

          <span className="section-label">
            WHY CHOOSE US
          </span>

          <h2>
            Travel With
            <span> Confidence.</span>
          </h2>

          <p>
            From your first enquiry to the end of your journey, we focus
            on reliable service, comfortable travel and easy communication.
          </p>

        </div>

        <div className="why-grid">

          {reasons.map((reason) => (
            <div
              className="why-card"
              key={reason.title}
            >

              <div className="why-icon">
                {reason.icon}
              </div>

              <div>
                <h3>{reason.title}</h3>

                <p>{reason.description}</p>
              </div>

            </div>
          ))}

        </div>

        <div className="why-bottom">

          <div className="why-bottom-content">

            <span>READY TO TRAVEL?</span>

            <h3>
              Let's plan your next journey.
            </h3>

            <p>
              Tell us your destination, travel dates and requirements.
              We'll help you find the right travel solution.
            </p>

          </div>

          <div className="why-bottom-buttons">

            <a
              href="#contact"
              className="why-primary-button"
            >
              Contact Us
            </a>

            <a
              href="https://wa.me/919999767429"
              target="_blank"
              rel="noreferrer"
              className="why-whatsapp-button"
            >
              💬 WhatsApp
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;