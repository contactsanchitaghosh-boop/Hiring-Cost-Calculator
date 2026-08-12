import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function useCountUp(target: number, duration = 1600) {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(target * eased);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [target, duration]);

  return value;
}

function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const value = useCountUp(to);

  const display = `${prefix}${value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;

  return <>{display}</>;
}

function Home() {
  return (
    <div className="landing-page">

      <nav className="landing-nav">
        <Link to="/" className="landing-logo">
          Hiring<span>Cost</span>
        </Link>

        <div className="landing-nav-links">
          <Link to="/" className="active">
            Home
          </Link>

          <Link to="/calculator">
            Calculator
          </Link>

          <a href="#how-it-works">
            How it works
          </a>
        </div>

        <Link
          to="/calculator"
          className="nav-cta"
        >
          Calculate cost
          <span>↗</span>
        </Link>
      </nav>


      <main>

        {/* HERO */}

        <section className="landing-hero">

          <div className="hero-copy">

            <div className="hero-label">
              <span className="label-dot"></span>
              HIRING COST CALCULATOR
            </div>

            <h1>
              Know the real
              <br />
              <em>cost</em> of your next hire.
            </h1>

            <p className="hero-text">
              Understand exactly where your hiring budget goes.
              Estimate recruitment, platform and service costs
              before you make your next hiring decision.
            </p>

            <Link
              to="/calculator"
              className="hero-button"
            >
              Calculate your hiring cost
              <span>→</span>
            </Link>

          </div>


          {/* 3D VISUAL */}

          <div className="cost-visual">

            <div className="visual-glow"></div>

            <div className="cost-stack">

              <div className="stack-layer layer-back">
                <span>LINKEDIN</span>
                <strong><CountUp to={13000} prefix="₹" /></strong>
              </div>

              <div className="stack-layer layer-middle">
                <span>DATABASE</span>
                <strong><CountUp to={2500} prefix="₹" /></strong>
              </div>

              <div className="stack-layer layer-front">

                <div className="stack-top">

                  <div>
                    <small>ESTIMATED COST</small>

                    <strong>
                      <CountUp to={67600} prefix="₹" />
                    </strong>

                    <span>
                      for 3 positions
                    </span>
                  </div>

                  <div className="stack-symbol">
                    ₹
                  </div>

                </div>

                <div className="stack-divider"></div>

                <div className="stack-details">

                  <div>
                    <span>Variable</span>
                    <strong><CountUp to={37500} prefix="₹" /></strong>
                  </div>

                  <div>
                    <span>Fixed</span>
                    <strong><CountUp to={14500} prefix="₹" /></strong>
                  </div>

                  <div>
                    <span>Service</span>
                    <strong><CountUp to={30} suffix="%" /></strong>
                  </div>

                </div>

              </div>

            </div>

            <div className="floating-number number-one">
              <CountUp to={8} prefix="+₹" suffix="K" />
            </div>

            <div className="floating-number number-two">
              <CountUp to={2.5} prefix="+₹" suffix="K" decimals={1} />
            </div>

          </div>

        </section>


        {/* INFORMATION STRIP */}

        <section
          className="cost-strip"
          id="how-it-works"
        >

          <div className="strip-intro">
            <span>WHAT WE CALCULATE</span>
            <p>
              A transparent view of the costs behind hiring.
            </p>
          </div>

          <div className="strip-item">
            <span>01</span>
            <div>
              <strong>Variable costs</strong>
              <small>
                Costs that scale with every position
              </small>
            </div>
          </div>

          <div className="strip-item">
            <span>02</span>
            <div>
              <strong>Fixed costs</strong>
              <small>
                Monthly costs that stay constant
              </small>
            </div>
          </div>

          <div className="strip-item">
            <span>03</span>
            <div>
              <strong>Service charge</strong>
              <small>
                30% applied to the total cost
              </small>
            </div>
          </div>

        </section>

      </main>

    </div>
  );
}

export default Home;