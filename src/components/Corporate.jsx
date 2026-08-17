import "./Corporate.css";

function Corporate() {
  return (
    <section className="corporate-section" id="corporate">
      <div className="corporate-container">

        {/* Left Content */}
        <div className="corporate-content">

          <span className="section-label">
            CORPORATE TRAVEL SOLUTIONS
          </span>

          <h2>
            Reliable Transportation
            <span> For Your Business.</span>
          </h2>

          <p className="corporate-intro">
            Looking for dependable vehicles for your company?
            Dinesh Tour & Travels provides corporate car and
            transportation services for businesses with flexible
            requirements and long-term support.
          </p>

          {/* Services */}
          <div className="corporate-services">

            <div className="corporate-service">
              <div className="corporate-service-icon">🚘</div>

              <div>
                <h3>Corporate Car Services</h3>
                <p>
                  Vehicles for employee transportation, business
                  travel, meetings and daily requirements.
                </p>
              </div>
            </div>

            <div className="corporate-service">
              <div className="corporate-service-icon">🤝</div>

              <div>
                <h3>Long-Term Vendorship</h3>
                <p>
                  Reliable vehicle solutions for companies looking
                  for regular or long-term transportation support.
                </p>
              </div>
            </div>

            <div className="corporate-service">
              <div className="corporate-service-icon">📅</div>

              <div>
                <h3>Flexible Requirements</h3>
                <p>
                  Discuss your company's vehicle requirements and
                  get a solution tailored to your needs.
                </p>
              </div>
            </div>

          </div>

          <a href="#contact" className="corporate-button">
            Discuss Your Requirement
            <span>→</span>
          </a>

        </div>

        {/* Right Side */}
        <div className="corporate-right">

          <div className="corporate-trust-card">

            <div className="trust-card-heading">
              <span>TRUSTED EXPERIENCE</span>
              <h3>Years of Corporate Service</h3>
            </div>

            <div className="corporate-stats">

              <div className="corporate-stat">
                <strong>10 Years</strong>
                <span>Providing cars to HCL Technologies</span>
              </div>

              <div className="corporate-stat-divider"></div>

              <div className="corporate-stat">
                <strong>5 Years</strong>
                <span>Providing cars to Carbon Check India Private Limited</span>
              </div>

            </div>

            <div className="corporate-trust-note">
              <span>✓</span>
              <p>
                Experience you can rely on for your business
                transportation requirements.
              </p>
            </div>

          </div>

          <div className="corporate-quote">
            <span>“</span>

            <p>
              Your business deserves transportation that is
              dependable, professional and easy to manage.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Corporate;