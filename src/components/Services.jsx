import "./Services.css";

const services = [
  {
    number: "01",
    icon: "🚗",
    tag: "TRANSPORTATION",
    title: "Car Rental & Cab Services",
    description:
      "Comfortable and reliable cars for local travel, airport transfers, outstation journeys and long-distance trips.",
  },
  {
    number: "02",
    icon: "🧳",
    tag: "TRAVEL",
    title: "Tour & Travel",
    description:
      "Plan memorable journeys across India with convenient transportation solutions tailored to your destination and requirements.",
  },
  {
    number: "03",
    icon: "🏢",
    tag: "BUSINESS",
    title: "Corporate Transportation",
    description:
      "Reliable vehicle solutions for companies, employees, business travel and long-term transportation requirements.",
    featured: true,
  },
  {
    number: "04",
    icon: "👨‍👩‍👧",
    tag: "GROUP TRAVEL",
    title: "Family & Group Travel",
    description:
      "Comfortable travel arrangements for families, groups, events, functions and special occasions.",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* SECTION HEADING */}
        <div className="section-heading services-heading">

          <span className="section-label">
            WHAT WE OFFER
          </span>

          <h2>
            Travel Services Designed
            <span> Around You.</span>
          </h2>

          <p>
            From everyday transportation to memorable journeys and
            corporate travel requirements, we provide reliable services
            originating from Noida–Delhi with bookings across India.
          </p>

        </div>

        {/* SERVICES */}
        <div className="services-grid">

          {services.map((service) => (
            <article
              className={`service-card ${
                service.featured ? "service-card-featured" : ""
              }`}
              key={service.number}
            >

              {/* TOP */}
              <div className="service-card-top">

                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-icon">
                  {service.icon}
                </div>

              </div>

              {/* CONTENT */}
              <div className="service-content">

                <span className="service-tag">
                  {service.tag}
                </span>

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.description}
                </p>

              </div>

              {/* FOOTER */}
              <div className="service-card-footer">

                <a
                  href="#contact"
                  className="service-link"
                >
                  Enquire Now
                  <span>→</span>
                </a>

                <span className="service-arrow">
                  ↗
                </span>

              </div>

            </article>
          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="services-cta">

          <div className="services-cta-content">

            <div className="services-cta-icon">
              💬
            </div>

            <div>
              <span>
                NOT SURE WHAT YOU NEED?
              </span>

              <h3>
                Tell us your requirement.
              </h3>

              <p>
                Our team will help you choose the right travel
                service and vehicle for your journey.
              </p>
            </div>

          </div>

          <div className="services-cta-buttons">

            <a
              href="https://wa.me/919999767429"
              target="_blank"
              rel="noreferrer"
              className="services-whatsapp"
            >
              💬 WhatsApp Us
            </a>

            <a
              href="tel:+917838627009"
              className="services-call"
            >
              📞 Call Us
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;