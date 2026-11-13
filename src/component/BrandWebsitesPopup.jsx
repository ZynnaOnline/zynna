
import React, { useEffect, useState, useCallback } from "react";
import { FaTimes, FaExternalLinkAlt, FaGlobe } from "react-icons/fa";

const STORAGE_KEY = "zynnaBrandsVisited_v2";

const BrandWebsitesPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  // FIRST SHOW: 300ms
  // REPEAT AFTER CLOSING: 60 SECONDS
  useEffect(() => {
    let alreadyVisited = false;

    try {
      alreadyVisited = localStorage.getItem(STORAGE_KEY) === "true";
    } catch (error) {
      console.warn("Popup storage unavailable:", error);
    }

    if (alreadyVisited) return;

    const delay = timerKey === 0 ? 300 : 60000;

    const timer = setTimeout(() => {
      setShowPopup(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [timerKey]);

  // CLOSE TEMPORARILY
  const closePopup = useCallback(() => {
    setShowPopup(false);
    setTimerKey((prev) => prev + 1);
  }, []);

  // PERMANENTLY STOP AFTER VISITING A WEBSITE
  const handleWebsiteVisit = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch (error) {
      console.warn("Could not save popup preference:", error);
    }

    setShowPopup(false);
  };

  // CLOSE USING ESCAPE KEY
  useEffect(() => {
    if (!showPopup) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showPopup, closePopup]);

  if (!showPopup) return null;

  return (
    <>
      <style>{`
        @keyframes brandPopupShine {
          to { left: 160%; }
        }

        @keyframes brandPopupPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(126,34,42,.5);
          }
          70% {
            box-shadow: 0 0 0 9px rgba(126,34,42,0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(126,34,42,0);
          }
        }

        @keyframes brandPopupFade {
          from {
            opacity: 0;
            transform: translateY(24px) scale(.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .brand-popup-shell,
        .brand-popup-shell * {
          box-sizing: border-box;
        }

        .brand-popup-shell {
          position: fixed !important;
          right: 28px !important;
          bottom: 28px !important;
          width: 350px;
          max-width: calc(100vw - 32px);
          max-height: calc(100vh - 40px);
          overflow-y: auto;
          padding: 26px 26px 24px;
          background: linear-gradient(145deg,#FBF8F2 0%,#F3EBDD 100%);
          color: #4A3428;
          z-index: 2147483647 !important;
          border-radius: 22px;
          border: 1px solid rgba(176,141,87,.35);
          box-shadow:
            0 18px 50px rgba(50,35,25,.22),
            0 2px 0 rgba(255,255,255,.7) inset;
          font-family: Arial,Helvetica,sans-serif;
          animation: brandPopupFade .6s cubic-bezier(.2,.8,.2,1);
          isolation: isolate;
        }

        .brand-popup-shell::before {
          content: "";
          position: absolute;
          top: 0;
          left: 26px;
          right: 26px;
          height: 3px;
          border-radius: 0 0 6px 6px;
          background: linear-gradient(
            90deg,transparent,#B08D57,transparent
          );
          pointer-events: none;
        }

        .brand-popup-shell::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 60%;
          height: 100%;
          background: linear-gradient(
            100deg,transparent,rgba(255,255,255,.55),transparent
          );
          transform: skewX(-18deg);
          pointer-events: none;
          animation: brandPopupShine 1.6s ease .7s 1;
        }

        .brand-popup-inner {
          position: relative;
          z-index: 1;
        }

        .brand-popup-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 5;
          width: 30px;
          height: 30px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: transparent;
          color: #6B5549;
          font-size: 18px;
          cursor: pointer;
          transition: background .25s ease,color .25s ease;
        }

        .brand-popup-close:hover {
          background: rgba(126,34,42,.1);
          color: #7E222A;
        }

        .brand-popup-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 16px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(126,34,42,.08);
          color: #7E222A;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          line-height: 1;
        }

        .brand-popup-dot {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #7E222A;
          animation: brandPopupPulse 1.8s ease-out infinite;
        }

        .brand-popup-title {
          margin: 0 0 10px;
          padding-right: 12px;
          color: #3B2A20;
          font-size: 25px;
          font-weight: 700;
          letter-spacing: -.4px;
          line-height: 1.2;
        }

        .brand-popup-title span {
          color: #7E222A;
        }

        .brand-popup-description {
          margin: 0 0 18px;
          color: #6B5549;
          font-size: 13px;
          line-height: 1.65;
        }

        .brand-popup-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .brand-popup-website {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          width: 100%;
          min-width: 0;
          padding: 12px;
          border: 1px solid rgba(176,141,87,.3);
          border-radius: 12px;
          background: rgba(255,255,255,.75);
          text-decoration: none !important;
          transition: border-color .3s ease,
                      transform .3s ease,
                      box-shadow .3s ease;
        }

        .brand-popup-website:hover {
          border-color: #7E222A;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(74,52,40,.12);
        }

        .brand-popup-info {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
        }

        .brand-popup-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 9px;
          background: #F8F5EF;
          color: #7E222A;
          font-size: 16px;
        }

        .brand-popup-name {
          margin: 0;
          color: #7E222A;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .7px;
          text-transform: uppercase;
        }

        .brand-popup-subtitle {
          margin: 4px 0 0;
          color: #6B5549;
          font-size: 10px;
          line-height: 1.4;
        }

        .brand-popup-visit {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 12px;
          border-radius: 999px;
          background: #7E222A;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          transition: background .3s ease;
        }

        .brand-popup-website:hover .brand-popup-visit {
          background: #4A3428;
        }

        .brand-popup-footer {
          margin: 16px 0 0;
          color: #6B5549;
          font-size: 10px;
          letter-spacing: .4px;
          text-align: center;
        }

        @media screen and (max-width: 768px) {
          .brand-popup-shell {
            right: 18px !important;
            bottom: 20px !important;
          }
        }

        @media screen and (max-width: 600px) {
          .brand-popup-shell {
            right: 12px !important;
            bottom: 14px !important;
            width: 320px;
            max-width: calc(100vw - 24px);
            padding: 22px 20px 20px;
            border-radius: 20px;
          }

          .brand-popup-title {
            font-size: 22px;
          }

          .brand-popup-description {
            font-size: 12px;
            margin-bottom: 16px;
          }

          .brand-popup-website {
            padding: 10px;
          }

          .brand-popup-name {
            font-size: 11px;
          }

          .brand-popup-visit {
            padding: 8px 10px;
            font-size: 9px;
          }
        }

        @media screen and (max-width: 360px) {
          .brand-popup-shell {
            padding: 19px 15px 17px;
          }

          .brand-popup-title {
            font-size: 20px;
          }

          .brand-popup-visit {
            padding: 8px;
            font-size: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-popup-shell,
          .brand-popup-shell *,
          .brand-popup-shell::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* FLOATING POPUP */}
      <div
        className="brand-popup-shell"
        role="dialog"
        aria-modal="false"
        aria-labelledby="brand-popup-title"
      >

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close popup"
          className="brand-popup-close"
        >
          <FaTimes />
        </button>

        <div className="brand-popup-inner">

          {/* BADGE */}
          <p className="brand-popup-badge">
            <span className="brand-popup-dot" />
            The Zynna Family
          </p>

          {/* HEADING */}
          <h2
            id="brand-popup-title"
            className="brand-popup-title"
          >
            Discover Our <span>Other Brands</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="brand-popup-description">
            Explore more from our family of websites and discover
            something beautiful.
          </p>

          {/* WEBSITE LINKS */}
          <div className="brand-popup-links">

            {/* ZYNNA ONLINE */}
            <a
              href="https://zynnaonline.in/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWebsiteVisit}
              className="brand-popup-website"
            >
              <div className="brand-popup-info">

                <div className="brand-popup-icon">
                  <FaGlobe />
                </div>

                <div>
                  <h3 className="brand-popup-name">
                    Zynna Online
                  </h3>

                  <p className="brand-popup-subtitle">
                    Explore Zynna Online
                  </p>
                </div>

              </div>

              <div className="brand-popup-visit">
                Visit
                <FaExternalLinkAlt />
              </div>
            </a>

            {/* DECOR GUILDD */}
            <a
              href="https://decorguildd.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWebsiteVisit}
              className="brand-popup-website"
            >
              <div className="brand-popup-info">

                <div className="brand-popup-icon">
                  <FaGlobe />
                </div>

                <div>
                  <h3 className="brand-popup-name">
                    Decor Guildd
                  </h3>

                  <p className="brand-popup-subtitle">
                    Explore Decor Guildd
                  </p>
                </div>

              </div>

              <div className="brand-popup-visit">
                Visit
                <FaExternalLinkAlt />
              </div>
            </a>

          </div>

          {/* FOOTER */}
          <p className="brand-popup-footer">
            Explore our websites and discover more.
          </p>

        </div>
      </div>
    </>
  );
};

export default BrandWebsitesPopup;
