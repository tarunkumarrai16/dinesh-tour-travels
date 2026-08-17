import "./Reviews.css";

const reviews = [
  {
    name: "Rahul Sharma",
    location: "Noida",
    rating: 5,
    review:
      "Very smooth experience. The car was comfortable and the service was professional. Would definitely book again.",
  },
  {
    name: "Priya Verma",
    location: "Delhi",
    rating: 5,
    review:
      "We booked a family trip and everything was handled very nicely. The journey was comfortable and hassle-free.",
  },
  {
    name: "Amit Kumar",
    location: "Noida",
    rating: 5,
    review:
      "Good service and easy communication. Booking through WhatsApp was very convenient. Highly recommended.",
  },
];

function Reviews() {
  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">

        <div className="section-heading reviews-heading">

          <span className="section-label">
            CUSTOMER REVIEWS
          </span>

          <h2>
            Experiences That
            <span> Speak For Us.</span>
          </h2>

          <p>
            We value every customer and every journey. Here's what some of
            our customers have to say about their experience with us.
          </p>

        </div>

        <div className="reviews-grid">

          {reviews.map((review) => (
            <article
              className="review-card"
              key={review.name}
            >

              <div className="review-top">

                <div className="review-avatar">
                  {review.name.charAt(0)}
                </div>

                <div>
                  <h3>{review.name}</h3>
                  <span>{review.location}</span>
                </div>

              </div>

              <div className="review-stars">
                {"★".repeat(review.rating)}
              </div>

              <p className="review-text">
                "{review.review}"
              </p>

              <span className="review-verified">
                ✓ Customer Review
              </span>

            </article>
          ))}

        </div>

        <div className="review-cta">

          <div>
            <span>TRAVELLED WITH US?</span>

            <h3>
              We'd love to hear about your experience.
            </h3>

            <p>
              Share your feedback with us and help other travellers
              choose with confidence.
            </p>
          </div>

          <a
            href="https://wa.me/919999767429"
            target="_blank"
            rel="noreferrer"
            className="review-button"
          >
            ✍️ Write a Review
          </a>

        </div>

      </div>
    </section>
  );
}

export default Reviews;