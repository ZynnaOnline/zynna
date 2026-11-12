
import React, { useEffect, useState, useCallback } from "react";
import { FaTimes, FaExternalLinkAlt, FaGlobe } from "react-icons/fa";

const BrandWebsitesPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  // SHOW POPUP AFTER 5 SECONDS
  // Repeats after temporary closing.
  useEffect(() => {
    if (localStorage.getItem("zynnaBrandsVisited") === "true") {
      return;
    }

    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [timerKey]);

  // CLOSE TEMPORARILY AND SHOW AGAIN AFTER 5 SECONDS
  const closePopup = useCallback(() => {
    setShowPopup(false);
    setTimerKey((prev) => prev + 1);
  }, []);

  // PERMANENTLY STOP AFTER CLICKING A WEBSITE LINK
  const handleWebsiteVisit = () => {
    localStorage.setItem("zynnaBrandsVisited", "true");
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
      <style>
        {`
          @keyframes brandPopupFade {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes brandPopupSlide {
            from {
              opacity: 0;
              transform: translateY(25px) scale(0.97);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .brand-popup-overlay {
            animation: brandPopupFade 0.3s ease-out;
          }

          .brand-popup-content {
            animation: brandPopupSlide 0.4s ease-out;
          }

          @media (prefers-reduced-motion: reduce) {
            .brand-popup-overlay,
            .brand-popup-content {
              animation: none;
            }
          }
        `}
      </style>

      {/* POPUP OVERLAY */}
      <div
        className="
          brand-popup-overlay fixed inset-0 z-[1000]
          flex items-center justify-center
          bg-black/55 backdrop-blur-[3px]
          px-4 py-5
        "
        onClick={closePopup}
      >
        {/* POPUP BOX */}
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brand-popup-title"
          className="
            brand-popup-content relative w-full max-w-[510px]
            max-h-[90vh] overflow-y-auto rounded-2xl
            bg-[#fffff0] shadow-2xl
            border border-[#832a32]/15
          "
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={closePopup}
            aria-label="Close popup"
            className="
              absolute top-4 right-4 z-20
              flex items-center justify-center
              w-9 h-9 rounded-full
              bg-white/15 border border-white/30
              text-white hover:bg-white
              hover:text-[#832a32] transition duration-300
            "
          >
            <FaTimes />
          </button>

          {/* HEADER */}
          <div
            className="
              relative overflow-hidden bg-[#832a32]
              px-6 pt-9 pb-8 sm:px-10 sm:pt-10 sm:pb-9
              text-center
            "
          >
            <div className="
              absolute -top-16 -right-12 w-40 h-40
              rounded-full border border-white/10
              pointer-events-none
            " />

            <div className="
              absolute -bottom-20 -left-12 w-48 h-48
              rounded-full border border-white/10
              pointer-events-none
            " />

            <div className="relative z-10">
              <div className="
                mx-auto mb-3 flex items-center justify-center
                w-11 h-11 rounded-full
                bg-white/15 border border-white/25
              ">
                <FaGlobe className="text-[#fffff0] text-lg" />
              </div>

              <p className="
                text-[10px] sm:text-xs font-semibold
                tracking-[3px] uppercase text-[#e8cfb5] mb-3
              ">
                The Zynna Family
              </p>

              <h2
                id="brand-popup-title"
                className="
                  text-2xl sm:text-3xl font-semibold
                  text-[#fffff0] tracking-wide leading-tight
                "
              >
                Discover Our Other Brands
              </h2>

              <p className="
                mt-3 text-xs sm:text-sm leading-relaxed
                text-white/80 max-w-[350px] mx-auto
              ">
                Explore more from our family of websites and discover
                something beautiful.
              </p>
            </div>
          </div>

          {/* WEBSITE LINKS */}
          <div className="px-5 py-6 sm:px-8 sm:py-8 space-y-4">

            {/* ZYNNA ONLINE */}
            <a
              href="https://zynnaonline.in/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWebsiteVisit}
              className="
                group flex items-center justify-between gap-3 w-full
                rounded-xl bg-white border border-[#832a32]/20
                px-4 py-4 sm:px-5 sm:py-5 shadow-sm
                transition-all duration-300
                hover:border-[#832a32] hover:shadow-md hover:-translate-y-1
              "
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="
                  shrink-0 flex items-center justify-center
                  w-11 h-11 rounded-lg bg-[#f8f5ef]
                  text-[#832a32] text-lg
                ">
                  <FaGlobe />
                </div>

                <div className="min-w-0">
                  <h3 className="
                    text-sm sm:text-base font-bold tracking-wide
                    text-[#832a32] uppercase
                  ">
                    Zynna Online
                  </h3>

                  <p className="text-[11px] sm:text-xs text-gray-500 mt-1">
                    Explore Zynna Online
                  </p>
                </div>
              </div>

              <div className="
                shrink-0 flex items-center gap-2 rounded-lg
                bg-[#832a32] text-white px-3 py-2.5
                text-[10px] sm:text-xs font-bold uppercase tracking-wide
                group-hover:bg-[#4a3428] transition
              ">
                Visit
                <FaExternalLinkAlt className="text-[9px]" />
              </div>
            </a>

            {/* DECOR GUILD */}
            <a
              href="https://decorguildd.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWebsiteVisit}
              className="
                group flex items-center justify-between gap-3 w-full
                rounded-xl bg-white border border-[#832a32]/20
                px-4 py-4 sm:px-5 sm:py-5 shadow-sm
                transition-all duration-300
                hover:border-[#832a32] hover:shadow-md hover:-translate-y-1
              "
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="
                  shrink-0 flex items-center justify-center
                  w-11 h-11 rounded-lg bg-[#f8f5ef]
                  text-[#832a32] text-lg
                ">
                  <FaGlobe />
                </div>

                <div className="min-w-0">
                  <h3 className="
                    text-sm sm:text-base font-bold tracking-wide
                    text-[#832a32] uppercase
                  ">
                    Decor Guild
                  </h3>

                  <p className="text-[11px] sm:text-xs text-gray-500 mt-1">
                    Explore Decor Guild
                  </p>
                </div>
              </div>

              <div className="
                shrink-0 flex items-center gap-2 rounded-lg
                bg-[#832a32] text-white px-3 py-2.5
                text-[10px] sm:text-xs font-bold uppercase tracking-wide
                group-hover:bg-[#4a3428] transition
              ">
                Visit
                <FaExternalLinkAlt className="text-[9px]" />
              </div>
            </a>

            {/* FOOTER TEXT */}
            <p className="
              pt-2 text-center text-[10px] sm:text-xs
              tracking-wide text-gray-500
            ">
              Explore our websites and discover more.
            </p>

          </div>
        </div>
      </div>
    </>
  );
};

export default BrandWebsitesPopup;
