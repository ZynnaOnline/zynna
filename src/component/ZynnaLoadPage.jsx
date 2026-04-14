import React, { useEffect, useState } from "react";

const ZynnaLoadPage = ({ onFinish }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [startPop, setStartPop] = useState(false);

  const firstBannerImage =
    "https://res.cloudinary.com/dp5koojwa/image/upload/v1774349304/Classical_Ivory_Royale_ced54w.jpg";

  useEffect(() => {
    const wipeTimer = setTimeout(() => {
      setShowLogo(true);
    }, 380);

    const popTimer = setTimeout(() => {
      setStartPop(true);
    }, 1750);

    return () => {
      clearTimeout(wipeTimer);
      clearTimeout(popTimer);
    };
  }, []);

  const handleAnimationEnd = (e) => {
    if (
      e.animationName === "zynnaLogoPopOutDesktop" ||
      e.animationName === "zynnaLogoPopOutMobile"
    ) {
      onFinish();
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden pointer-events-none">
      {/* banner image behind loader */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${firstBannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* black overlay */}
      <div
        className={`absolute inset-0 z-[2] zynna-black ${
          startPop ? "zynna-black-fade" : ""
        }`}
      />

      {/* text logo */}
      {showLogo && (
        <div className="absolute inset-0 z-[3] flex items-center justify-center px-3 sm:px-4 overflow-hidden">
          <h1
            onAnimationEnd={handleAnimationEnd}
            className={`zynna-logo ${startPop ? "zynna-logo-pop" : ""}`}
            style={{
              backgroundImage: `url(${firstBannerImage})`,
            }}
          >
            ZYNNA
          </h1>
        </div>
      )}

      <style>{`
        .zynna-black {
          background: #000;
          transform: scaleX(0);
          transform-origin: left center;
          animation: zynnaWipe 0.38s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }

        .zynna-black-fade {
          animation: zynnaBlackFadeOut 1.05s ease forwards;
        }

        .zynna-logo {
          margin: 0;
          padding: 0;
          display: block;
          font-family: "Poppins", sans-serif;
          font-weight: 700;
          text-transform: uppercase;
          text-align: center;
          line-height: 0.82;
          letter-spacing: 0.05em;
          font-size: clamp(5.8rem, 23vw, 15rem);

          /* fallback logo color */
          color: #832a32;

          /* image fill */
          background-repeat: no-repeat;
          background-position: center center;
          background-size: cover;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;

          opacity: 0;
          transform: scale(2.15);
          will-change: transform, opacity;

          animation:
            zynnaFadeIn 0.18s ease forwards,
            zynnaSettle 1.05s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0s, 0.18s;
        }

        .zynna-logo-pop {
          animation: zynnaLogoPopOutDesktop 1.08s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
        }

        /* fallback if clip is not supported */
        @supports not ((-webkit-background-clip: text) or (background-clip: text)) {
          .zynna-logo {
            background: none !important;
            color: #832a32 !important;
            -webkit-text-fill-color: #832a32 !important;
          }
        }

        @keyframes zynnaWipe {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @keyframes zynnaFadeIn {
          from {
            opacity: 0;
            transform: scale(2.15);
          }
          to {
            opacity: 1;
            transform: scale(2.15);
          }
        }

        @keyframes zynnaSettle {
          from {
            transform: scale(2.15);
          }
          to {
            transform: scale(1);
          }
        }

        @keyframes zynnaLogoPopOutDesktop {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(3.1);
          }
        }

        @keyframes zynnaBlackFadeOut {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @media (max-width: 1024px) {
          .zynna-logo {
            font-size: clamp(4.8rem, 22vw, 10rem);
            letter-spacing: 0.04em;
            line-height: 0.84;
          }
        }

        @media (max-width: 768px) {
          .zynna-logo {
            font-size: clamp(3.7rem, 20vw, 6.8rem);
            letter-spacing: 0.025em;
            line-height: 0.9;
            background-position: center center;
            background-size: cover;
          }

          .zynna-logo-pop {
            animation: zynnaLogoPopOutMobile 1s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
          }
        }

        @media (max-width: 480px) {
          .zynna-logo {
            font-size: clamp(3rem, 19vw, 5.3rem);
            letter-spacing: 0.015em;
            line-height: 0.94;
          }
        }

        @keyframes zynnaLogoPopOutMobile {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(2.45);
          }
        }
      `}</style>
    </div>
  );
};

export default ZynnaLoadPage;