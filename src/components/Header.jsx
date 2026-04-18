import React, { useState, useEffect } from "react";
import "./header.css";

function Header() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // close tooltip on outside click (mobile)
  useEffect(() => {
    const handleClick = () => setShowTooltip(false);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="page-header">
      <h1 className="page-title">Tax Harvesting</h1>

      <div
        className="how-wrapper"
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="how-it-works"
          onClick={() => isMobile && setShowTooltip(!showTooltip)}
        >
          How it works?
        </span>

        <div className={`tooltip ${showTooltip ? "show" : ""}`}>
          {isMobile ? (
            <p>
              Tap assets → instantly see updated tax liability.
            </p>
          ) : (
            <>
              <ul>
                <li>See your capital gains for FY 2024-25 in the left card</li>
                <li>Check boxes for assets to reduce tax liability</li>
                <li>Instantly see updated tax liability in the right card</li>
              </ul>
              <p className="pro-tip">
                <b>Pro tip:</b> Experiment with combinations of your holdings to optimize your tax liability
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;