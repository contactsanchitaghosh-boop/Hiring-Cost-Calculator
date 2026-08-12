import { useState } from "react";
import { Link } from "react-router-dom";

function Calculator() {
  const [jobs, setJobs] = useState(3);

  const recruiter = jobs * 8000;
  const naukri = jobs * 2000;
  const database = jobs * 2500;

  const variableCost = recruiter + naukri + database;

  const ats = 1500;
  const linkedin = 13000;

  const totalCost = variableCost + ats + linkedin;

  const serviceCharge = totalCost * 0.3;

  const productPrice = totalCost + serviceCharge;

  const productPriceGBP = productPrice / 128.6;

  const formatINR = (value: number) =>
    `₹${Math.round(value).toLocaleString("en-IN")}`;

  return (
    <div className="calculator-page">

      <nav className="navbar">
        <div className="logo">Hiring Cost</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/calculator">Calculator</Link>
        </div>
      </nav>

      <main className="calculator-container">

        <div className="calculator-heading">

          <p className="eyebrow">
            HIRING COST CALCULATOR
          </p>

          <h1>
            Calculate your hiring cost.
          </h1>

          <p>
            Adjust the number of positions to see
            your estimated cost instantly.
          </p>

        </div>

        <div className="job-selector">

          <div>
            <strong>
              Number of positions
            </strong>

            <span>
              How many positions are you hiring for?
            </span>
          </div>

          <div className="job-controls">

            <button
              onClick={() =>
                setJobs(Math.max(1, jobs - 1))
              }
            >
              −
            </button>

            <input
              type="number"
              min="1"
              value={jobs}
              onChange={(event) =>
                setJobs(
                  Math.max(1, Number(event.target.value))
                )
              }
            />

            <button
              onClick={() =>
                setJobs(jobs + 1)
              }
            >
              +
            </button>

          </div>

        </div>

        <div className="calculation-layout">

          <div className="cost-card">

            <h2>
              Cost breakdown
            </h2>

            <p className="cost-description">
              Estimated costs for {jobs}{" "}
              {jobs === 1 ? "position" : "positions"}.
            </p>

            <div className="cost-section">

              <h3>
                Variable costs
              </h3>

              <div className="cost-row">
                <span>
                  Recruiter
                  <small>₹8,000 × {jobs}</small>
                </span>

                <strong>
                  {formatINR(recruiter)}
                </strong>
              </div>

              <div className="cost-row">
                <span>
                  Naukri Job Post
                  <small>₹2,000 × {jobs}</small>
                </span>

                <strong>
                  {formatINR(naukri)}
                </strong>
              </div>

              <div className="cost-row">
                <span>
                  Database Access
                  <small>₹2,500 × {jobs}</small>
                </span>

                <strong>
                  {formatINR(database)}
                </strong>
              </div>

              <div className="cost-row total-row">
                <span>
                  Variable Cost
                </span>

                <strong>
                  {formatINR(variableCost)}
                </strong>
              </div>

            </div>

            <div className="cost-section">

              <h3>
                Fixed monthly costs
              </h3>

              <div className="cost-row">
                <span>
                  ATS
                  <small>Fixed / month</small>
                </span>

                <strong>
                  {formatINR(ats)}
                </strong>
              </div>

              <div className="cost-row">
                <span>
                  LinkedIn
                  <small>Fixed / month</small>
                </span>

                <strong>
                  {formatINR(linkedin)}
                </strong>
              </div>

              <div className="cost-row total-row">
                <span>
                  Total Cost
                </span>

                <strong>
                  {formatINR(totalCost)}
                </strong>
              </div>

            </div>

            <div className="cost-row service-row">
              <span>
                Service Charge
                <small>30% of total cost</small>
              </span>

              <strong>
                {formatINR(serviceCharge)}
              </strong>
            </div>

          </div>

          <div className="price-card">

            <p>
              PRODUCT PRICE
            </p>

            <h2>
              {formatINR(productPrice)}
            </h2>

            <div className="gbp">
              ≈ £
              {Math.round(productPriceGBP).toLocaleString("en-GB")}
            </div>

            <div className="price-divider" />

            <p className="price-note">
              This estimate includes variable recruitment
              costs, fixed monthly costs and the 30%
              service charge.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Calculator;