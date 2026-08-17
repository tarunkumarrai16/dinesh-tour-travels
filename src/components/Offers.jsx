import "./Offers.css";

const offers = [
  {
    type: "NEW CUSTOMER",
    icon: "🎉",
    title: "Welcome Offer",
    description:
      "Booking with Dinesh Tour & Travels for the first time? Get in touch with us for a special introductory offer on your eligible booking.",
    button: "Claim Your Offer",
    className: "new-offer",
  },
  {
    type: "REPEAT CUSTOMER",
    icon: "⭐",
    title: "Loyalty Benefits",
    description:
      "Already travelled with us? Thank you for coming back. Ask us about special benefits and offers available for your next booking.",
    button: "Get Loyalty Offer",
    className: "loyalty-offer",
  },
  {
    type: "FAMILY & GROUP",
    icon: "👨‍👩‍👧‍👦",
    title: "Group Travel Deal",
    description:
      "Travelling with family, friends or a group? Share your requirements with us and get a customized travel quotation.",
    button: "Get Group Quote",
    className: "group-offer",
  },
];

function Offers() {
  return (
    <section className="offers-section" id="offers">
      <div className="offers-container">

        {/* HEADING */}
        <div className="section-heading offers-heading">

          <span className="section-label">
            SPECIAL OFFERS
          </span>

          <h2>
            More Travel,
            <span> More Benefits.</span>
          </h2>

          <p>
            Whether you are travelling with us for the first time or
            returning again, we always try to make your journey more
            valuable.
          </p>

        </div>

        {/* OFFER CARDS */}
        <div className="offers-grid">

          {offers.map((offer) => (
            <article
              className={`offer-card ${offer.className}`}
              key={offer.title}
            >

              {/* TOP */}
              <div className="offer-card-top">

                <div className="offer-card-icon">
                  {offer.icon}
                </div>

                <span className="offer-type">
                  {offer.type}
                </span>

              </div>

              {/* CONTENT */}
              <div className="offer-card-content">

                <h3>
                  {offer.title}
                </h3>

                <p>
                  {offer.description}
                </p>

              </div>

              {/* BUTTON */}
              <a
                href="#contact"
                className="offer-button"
              >
                {offer.button}
                <span>→</span>
              </a>

            </article>
          ))}

        </div>

        {/* OFFER BANNER */}
        <div className="offers-banner">

          <div className="offers-banner-icon">
            💡
          </div>

          <div className="offers-banner-content">

            <span>
              LOOKING FOR A BETTER DEAL?
            </span>

            <h3>
              Tell us where you are going.
            </h3>

            <p>
              Share your route, date and travel requirements.
              We will help you with the most suitable option.
            </p>

          </div>

          <a
            href="https://wa.me/919999767429"
            target="_blank"
            rel="noreferrer"
            className="offers-banner-button"
          >
            💬 Ask on WhatsApp
            <span>→</span>
          </a>

        </div>

        {/* NOTE */}
        <div className="offers-note">

          <span>ⓘ</span>

          <p>
            Offers may vary depending on the service, route,
            vehicle and booking requirements. Contact us to know
            the current offer applicable to your journey.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Offers;