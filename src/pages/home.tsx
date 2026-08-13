import { useState } from "react";
import { Link } from "react-router-dom";

type CostItem = {
  id: number;
  name: string;
  type: string;
  selected: boolean;
  myCost: number;
  justoHireCost: number;
};

function Home() {
  const [numberOfPositions, setNumberOfPositions] = useState(2);

  const [costItems, setCostItems] = useState<CostItem[]>([
    {
      id: 1,
      name: "Recruiter",
      type: "Per job",
      selected: true,
      myCost: 0,
      justoHireCost: 8000,
    },
    {
      id: 2,
      name: "Naukri Job Post",
      type: "Per job",
      selected: true,
      myCost: 0,
      justoHireCost: 2000,
    },
    {
      id: 3,
      name: "Database Access",
      type: "Per job",
      selected: true,
      myCost: 0,
      justoHireCost: 2500,
    },
    {
      id: 4,
      name: "ATS",
      type: "Fixed / month",
      selected: true,
      myCost: 0,
      justoHireCost: 1500,
    },
    {
      id: 5,
      name: "LinkedIn",
      type: "Fixed / month",
      selected: true,
      myCost: 0,
      justoHireCost: 13000,
    },
  ]);

  const [showResults, setShowResults] = useState(false);
  const [calcBasis, setCalcBasis] = useState<"user" | "justo">("user");

  const scrollToCalculator = () => {
    document.getElementById("calculator")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const updateCostItem = (
    id: number,
    field: keyof CostItem,
    value: string | number | boolean
  ) => {
    setCostItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };

  const addCostItem = () => {
    const newItem: CostItem = {
      id: Date.now(),
      name: "New Cost Item",
      type: "Fixed / month",
      selected: true,
      myCost: 0,
      justoHireCost: 0,
    };

    setCostItems((items) => [...items, newItem]);
  };

  const calculateCosts = () => {
    setShowResults(true);

    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const variableItems = costItems.filter(
    (item) =>
      item.selected &&
      (item.type === "Per job" || item.type === "Per recruiter")
  );

  const fixedItems = costItems.filter(
    (item) =>
      item.selected &&
      item.type !== "Per job" &&
      item.type !== "Per recruiter"
  );

  const currentVariableCost = variableItems.reduce(
    (total, item) => total + item.myCost * numberOfPositions,
    0
  );

  const justoHireVariableCost = variableItems.reduce(
    (total, item) => total + item.justoHireCost * numberOfPositions,
    0
  );

  const currentFixedCost = fixedItems.reduce(
    (total, item) => total + item.myCost,
    0
  );

  const justoHireFixedCost = fixedItems.reduce(
    (total, item) => total + item.justoHireCost,
    0
  );

  const currentTotalCost =
    currentVariableCost + currentFixedCost;

  const justoHireTotalCost =
    justoHireVariableCost + justoHireFixedCost;

  const currentServiceCharge = currentTotalCost * 0.3;
  const justoHireServiceCharge = justoHireTotalCost * 0.3;

  const currentProductPrice =
    currentTotalCost + currentServiceCharge;

  const justoHireProductPrice =
    justoHireTotalCost + justoHireServiceCharge;

  const currentProductPriceEUR = currentProductPrice / 110;
  const justoHireProductPriceEUR = justoHireProductPrice / 110;

  const isPerJob = (type: string) =>
    type === "Per job" || type === "Per recruiter";

  const getItemCurrentCost = (item: CostItem) =>
    item.selected
      ? isPerJob(item.type)
        ? item.myCost * numberOfPositions
        : item.myCost
      : 0;

  const getItemJustoHireCost = (item: CostItem) =>
    item.selected
      ? isPerJob(item.type)
        ? item.justoHireCost * numberOfPositions
        : item.justoHireCost
      : 0;

  return (
    <div className="landing-page">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="landing-nav">

        <Link to="/" className="landing-logo">
          Hiring<span>Cost</span>
        </Link>

        <div className="landing-nav-links">

          <a href="#home" className="active">
            Home
          </a>

          <button onClick={scrollToCalculator}>
            Calculate Cost
          </button>

        </div>

      </nav>


      <main>

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="hero-section" id="home">

          <div className="hero-panel">

            <div className="hero-label">
              <span className="label-dot"></span>
              HIRING COST CALCULATOR
            </div>

            <h1>
              Know the real cost
              <br />
              <em>of your next hire.</em>
            </h1>

            <p className="hero-text">
              Understand and compare the true costs involved in
              your hiring decisions.
            </p>

            <button
              className="hero-button"
              onClick={scrollToCalculator}
            >
              Calculate your hiring cost
              <span>↓</span>
            </button>

          </div>

        </section>


        {/* =====================================================
            FEATURE CARDS
        ===================================================== */}

        <section className="feature-section">

          <div className="feature-card">
            <span className="feature-number">01</span>

            <div>
              <h3>Compare hiring costs</h3>
              <p>
                Compare your current hiring expenses with
                JustoHire costs.
              </p>
            </div>
          </div>


          <div className="feature-card">
            <span className="feature-number">02</span>

            <div>
              <h3>Build your hiring plan</h3>
              <p>
                Choose the recruitment platforms and services
                you actually need.
              </p>
            </div>
          </div>


          <div className="feature-card">
            <span className="feature-number">03</span>

            <div>
              <h3>Customize your costs</h3>
              <p>
                Enter your own costs and add additional cost
                items when needed.
              </p>
            </div>
          </div>


          <div className="feature-card">
            <span className="feature-number">04</span>

            <div>
              <h3>See your final estimate</h3>
              <p>
                Get a clear view of your total hiring cost and
                product price.
              </p>
            </div>
          </div>

        </section>


        {/* =====================================================
            COST CUSTOMIZATION TABLE
        ===================================================== */}

        <section
          id="calculator"
          className="calculator-anchor"
        >

          <div className="calculator-container">

            <div className="calculator-header">

              <div>
                <span className="calculator-label">
                  CALCULATE YOUR COST
                </span>

                <h2>
                  Customize your hiring plan
                </h2>

                <p>
                  Select the services you need and enter your
                  own costs to compare them with JustoHire.
                </p>
              </div>

              <div className="positions-control">

                <label>
                  Number of positions
                </label>

                <div className="position-input">

                  <button
                    onClick={() =>
                      setNumberOfPositions(
                        Math.max(1, numberOfPositions - 1)
                      )
                    }
                  >
                    −
                  </button>

                  <input
                    type="number"
                    min="1"
                    value={numberOfPositions}
                    onChange={(e) =>
                      setNumberOfPositions(
                        Math.max(1, Number(e.target.value))
                      )
                    }
                  />

                  <button
                    onClick={() =>
                      setNumberOfPositions(
                        numberOfPositions + 1
                      )
                    }
                  >
                    +
                  </button>

                </div>

              </div>

            </div>


            {/* CALCULATE BASIS TOGGLE */}

            <div className="calc-basis-toggle">

              <span className="calc-basis-label">
                Calculate using:
              </span>

              <div className="calc-basis-options">

                <button
                  className={
                    calcBasis === "user"
                      ? "calc-basis-btn active"
                      : "calc-basis-btn"
                  }
                  onClick={() => setCalcBasis("user")}
                >
                  User Entered Cost
                </button>

                <button
                  className={
                    calcBasis === "justo"
                      ? "calc-basis-btn active"
                      : "calc-basis-btn"
                  }
                  onClick={() => setCalcBasis("justo")}
                >
                  JustoHire Cost
                </button>

              </div>

            </div>


            {/* TABLE */}

            <div className="cost-table-wrapper">

              <table className="cost-table">

                <thead>
                  <tr>

                    <th>
                      Cost Item
                    </th>

                    <th>
                      Type
                    </th>

                    <th>
                      Yes / No
                    </th>

                    <th>
                      User Entered Cost
                    </th>

                    <th>
                      With JustoHire
                    </th>

                    <th>
                      User Hiring Cost
                    </th>

                    <th>
                      JustoHire Hiring Cost
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {costItems.map((item) => (

                    <tr key={item.id}>

                      <td>
                        <input
                          className="table-text-input"
                          value={item.name}
                          onChange={(e) =>
                            updateCostItem(
                              item.id,
                              "name",
                              e.target.value
                            )
                          }
                        />
                      </td>

                      <td>
                        <select
                          className="table-select"
                          value={item.type}
                          onChange={(e) =>
                            updateCostItem(
                              item.id,
                              "type",
                              e.target.value
                            )
                          }
                        >
                          <option value="Per job">
                            Per job
                          </option>

                          <option value="Per recruiter">
                            Per recruiter
                          </option>

                          <option value="Fixed / month">
                            Fixed / month
                          </option>

                        </select>
                      </td>

                      <td>

                        <button
                          className={
                            item.selected
                              ? "yes-no-button selected"
                              : "yes-no-button"
                          }
                          onClick={() =>
                            updateCostItem(
                              item.id,
                              "selected",
                              !item.selected
                            )
                          }
                        >
                          {item.selected ? "Yes" : "No"}
                        </button>

                      </td>

                      <td>

                        <div className="amount-input">
                          <span>₹</span>

                          <input
                            type="number"
                            value={item.myCost === 0 ? "" : item.myCost}
                            disabled={calcBasis === "justo"}
                            onChange={(e) =>
                              updateCostItem(
                                item.id,
                                "myCost",
                                e.target.value === ""
                                  ? 0
                                  : Number(e.target.value)
                              )
                            }
                          />
                        </div>

                      </td>

                      <td>

                        <div className="justohire-fixed">
                          ₹
                          {item.justoHireCost.toLocaleString(
                            "en-IN"
                          )}
                        </div>

                      </td>

                      <td>
                        <div className="calculated-cost">
                          ₹
                          {getItemCurrentCost(item).toLocaleString(
                            "en-IN"
                          )}
                        </div>
                      </td>

                      <td>
                        <div className="calculated-cost justo">
                          ₹
                          {getItemJustoHireCost(item).toLocaleString(
                            "en-IN"
                          )}
                        </div>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>


            {/* ADD COST */}

            <button
              className="add-cost-button"
              onClick={addCostItem}
            >
              + Add another cost item
            </button>


            {/* CALCULATE */}

            <div className="calculate-action">

              <button
                className="calculate-button"
                onClick={calculateCosts}
              >
                Calculate
                <span>→</span>
              </button>

            </div>

          </div>

        </section>


        {/* =====================================================
            RESULTS
        ===================================================== */}

        {showResults && (

          <section
            id="results"
            className="results-section"
          >

            <div className="results-container">

              <div className="results-heading">

                <span>
                  YOUR HIRING ESTIMATE
                </span>

                <h2>
                  Here's what your hiring cost looks like.
                </h2>

              </div>


              <div className="results-layout">


                {/* COST BREAKDOWN */}

                <div className="results-card">

                  {calcBasis === "user" ? (
                    <div className="results-column">

                      <h3>
                        User Hiring Cost
                      </h3>

                      {costItems
                        .filter((item) => item.selected)
                        .map((item) => (
                          <div
                            className="result-row"
                            key={item.id}
                          >
                            <span>
                              {item.name}
                            </span>

                            <strong>
                              ₹
                              {getItemCurrentCost(item).toLocaleString(
                                "en-IN"
                              )}
                            </strong>
                          </div>
                        ))}

                      <div className="result-row total">
                        <span>
                          Total Cost
                        </span>

                        <strong>
                          ₹
                          {currentTotalCost.toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>

                      <div className="result-row service">
                        <span>
                          Service Charge
                          <small>
                            30% of total cost
                          </small>
                        </span>

                        <strong>
                          ₹
                          {currentServiceCharge.toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>

                      <div className="result-row final-price">
                        <span>
                          Final Product Price
                        </span>

                        <strong>
                          ₹
                          {currentProductPrice.toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>

                    </div>
                  ) : (
                    <div className="results-column">

                      <h3>
                        JustoHire Hiring Cost
                      </h3>

                      {costItems
                        .filter((item) => item.selected)
                        .map((item) => (
                          <div
                            className="result-row"
                            key={item.id}
                          >
                            <span>
                              {item.name}
                            </span>

                            <strong>
                              ₹
                              {getItemJustoHireCost(item).toLocaleString(
                                "en-IN"
                              )}
                            </strong>
                          </div>
                        ))}

                      <div className="result-row total">
                        <span>
                          Total Cost
                        </span>

                        <strong>
                          ₹
                          {justoHireTotalCost.toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>

                      <div className="result-row service">
                        <span>
                          Service Charge
                          <small>
                            30% of total cost
                          </small>
                        </span>

                        <strong>
                          ₹
                          {justoHireServiceCharge.toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>

                      <div className="result-row final-price">
                        <span>
                          Final Product Price
                        </span>

                        <strong>
                          ₹
                          {justoHireProductPrice.toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>

                    </div>
                  )}


                  {/* PRODUCT PRICE */}

                  <div className="product-price-card">

                    <span>
                      PRODUCT PRICE
                    </span>

                    <strong>
                      ₹
                      {calcBasis === "user"
                        ? currentProductPrice.toLocaleString("en-IN")
                        : justoHireProductPrice.toLocaleString("en-IN")}
                    </strong>

                    <div className="product-price-eur">
                      ≈ €
                      {Math.round(
                        calcBasis === "user"
                          ? currentProductPriceEUR
                          : justoHireProductPriceEUR
                      ).toLocaleString("en-IN")}
                    </div>

                    <small>
                      Based on{" "}
                      {calcBasis === "user"
                        ? "User Entered Cost"
                        : "JustoHire Cost"}
                    </small>

                  </div>

                </div>

              </div>

            </div>

          </section>

        )}

      </main>

    </div>
  );
}

export default Home;