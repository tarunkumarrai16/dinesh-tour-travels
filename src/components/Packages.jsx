import "./Packages.css";

const packages = [
  {
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=90",
    location: "Rajasthan",
    title: "Royal Rajasthan",
    duration: "4–7 Days",
    description:
      "Explore magnificent forts, palaces, colourful culture and the royal heritage of Rajasthan.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=90",
    location: "Agra",
    title: "Agra & Taj Mahal",
    duration: "1–2 Days",
    description:
      "Experience the iconic Taj Mahal along with the historic monuments and culture of Agra.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522359647283-5f2b3f4f2f9f?auto=format&fit=crop&w=1000&q=90",
    location: "Himachal Pradesh",
    title: "Himachal Escape",
    duration: "4–8 Days",
    description:
      "Enjoy scenic mountain roads, beautiful valleys and peaceful hill destinations.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=90",
    location: "Kerala",
    title: "Kerala Getaway",
    duration: "5–8 Days",
    description:
      "Discover peaceful backwaters, beaches, greenery and the natural beauty of Kerala.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?auto=format&fit=crop&w=1000&q=90",
    location: "Goa",
    title: "Goa Holiday",
    duration: "3–5 Days",
    description:
      "Relax by beautiful beaches and enjoy a memorable getaway with friends or family.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=90",
    location: "Uttarakhand",
    title: "Uttarakhand Retreat",
    duration: "3–6 Days",
    description:
      "Travel through scenic mountain roads and explore peaceful destinations across Uttarakhand.",
  },
];

function Packages() {
  return (
    <section className="packages-section" id="packages">
      <div className="packages-container">

        {/* SECTION HEADING */}
        <div className="section-heading packages-heading">

          <span className="section-label">
            POPULAR DESTINATIONS
          </span>

          <h2>
            Where Will You
            <span> Go Next?</span>
          </h2>

          <p>
            From short getaways to long vacations, explore some of the
            destinations you can travel to with Dinesh Tour & Travels.
          </p>

        </div>

        {/* PACKAGE GRID */}
        <div className="packages-grid">

          {packages.map((pkg, index) => (
            <article
              className="package-card"
              key={pkg.title}
            >

              {/* IMAGE */}
              <div className="package-image-wrapper">

                <img
                  src={pkg.image}
                  alt={`${pkg.title} travel destination`}
                  className="package-image"
                  loading="lazy"
                />

                <div className="package-image-overlay"></div>

                {/* LOCATION */}
                <span className="package-location">
                  📍 {pkg.location}
                </span>

                {/* NUMBER */}
                <span className="package-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>

              {/* CONTENT */}
              <div className="package-content">

                <div className="package-meta">

                  <span className="package-duration">
                    🕒 {pkg.duration}
                  </span>

                  <span className="package-type">
                    TOUR PACKAGE
                  </span>

                </div>

                <h3>
                  {pkg.title}
                </h3>

                <p>
                  {pkg.description}
                </p>

                <div className="package-footer">

                  <a
                    href="#contact"
                    className="package-button"
                  >
                    Enquire Now
                    <span>→</span>
                  </a>

                  <span className="package-custom">
                    Customizable
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* CUSTOM TRIP CTA */}
        <div className="custom-trip">

          <div className="custom-trip-icon">
            🗺️
          </div>

          <div className="custom-trip-content">

            <span className="custom-trip-label">
              YOUR DESTINATION, YOUR WAY
            </span>

            <h3>
              Can't find your destination?
            </h3>

            <p>
              Tell us where you want to go, your travel dates and
              requirements. We can help create a customized trip for you.
            </p>

          </div>

          <a
            href="https://wa.me/919999767429"
            target="_blank"
            rel="noreferrer"
            className="custom-trip-button"
          >
            Plan My Trip
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Packages;