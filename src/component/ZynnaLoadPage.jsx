import React, { useEffect, useState } from "react";

const ZynnaLoadPage = ({ onFinish }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [showBannerInText, setShowBannerInText] = useState(false);
  const [startPop, setStartPop] = useState(false);

  const firstBannerImage =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1775033269/Classical_Ivory_Royale_ced54w_otnzbh.jpg";

  useEffect(() => {
    // black wipe finishes, then white logo appears
    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 2000);

    // banner appears only inside text later
    const bannerTextTimer = setTimeout(() => {
      setShowBannerInText(true);
    }, 3000);

    // keep filled-text stage for around 3 sec
    const popTimer = setTimeout(() => {
      setStartPop(true);
    }, 5000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(bannerTextTimer);
      clearTimeout(popTimer);
    };
  }, []);

  const handleAnimationEnd = (e) => {
    if (e.animationName === "zynnaLogoPopOut") {
      onFinish();
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden pointer-events-none">
      {/* real banner image behind everything, but hidden until final reveal */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${firstBannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* white background first */}
      <div className="absolute inset-0 z-[2] bg-white zynna-white-start" />

      {/* black wipe from left to right */}
      <div
        className={`absolute inset-0 z-[3] zynna-black ${
          startPop ? "zynna-black-fade" : ""
        }`}
      />

      {/* logo */}
      {showLogo && (
        <div className="absolute inset-0 z-[4] flex items-center justify-center px-2 overflow-hidden">
          <h1
            onAnimationEnd={handleAnimationEnd}
            className={`zynna-logo ${showBannerInText ? "zynna-logo-filled" : ""} ${
              startPop ? "zynna-logo-pop" : ""
            }`}
            style={{
              backgroundImage: showBannerInText ? `url(${firstBannerImage})` : "none",
            }}
          >
            ZYNNA
          </h1>
        </div>
      )}

      <style>{`
        .zynna-white-start {
          opacity: 1;
          animation: zynnaWhiteHide 0.01s linear forwards;
          animation-delay: 2s;
        }

        .zynna-black {
          background: #000;
          transform: scaleX(0);
          transform-origin: left center;
          animation: zynnaWipe 2s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }

        .zynna-black-fade {
          animation: zynnaBlackFadeOut 1.15s ease forwards;
        }

        .zynna-logo {
          margin: 0;
          padding: 0;
          font-family: "Poppins", sans-serif;
          font-weight: 700;
          text-transform: uppercase;
          text-align: center;
          line-height: 0.84;
          letter-spacing: 0.05em;
          font-size: clamp(6rem, 26vw, 18rem);

          color: #fff;
          -webkit-text-fill-color: #fff;

          background-repeat: no-repeat;
          background-position: center center;
          background-size: cover;

          opacity: 0;
          transform: scale(2.25);
          animation:
            zynnaFadeIn 0.3s ease forwards,
            zynnaSettle 1.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0s, 0.3s;
        }

        .zynna-logo-filled {
          color: transparent !important;
          -webkit-text-fill-color: transparent !important;
          -webkit-background-clip: text !important;
          background-clip: text !important;
        }

        .zynna-logo-pop {
          animation: zynnaLogoPopOut 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
        }

        @keyframes zynnaWhiteHide {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
            visibility: hidden;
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
            transform: scale(2.25);
          }
          to {
            opacity: 1;
            transform: scale(2.25);
          }
        }

        @keyframes zynnaSettle {
          from {
            transform: scale(2.25);
          }
          to {
            transform: scale(1);
          }
        }

        @keyframes zynnaLogoPopOut {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(3.2);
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

        @media (max-width: 768px) {
          .zynna-logo {
            font-size: clamp(3.8rem, 20vw, 7rem);
            letter-spacing: 0.02em;
            line-height: 0.9;
          }
        }

        @media (max-width: 480px) {
          .zynna-logo {
            font-size: clamp(3.2rem, 22vw, 6rem);
            letter-spacing: 0.01em;
            line-height: 0.95;
          }

          @keyframes zynnaLogoPopOut {
            from {
              opacity: 1;
              transform: scale(1);
            }
            to {
              opacity: 0;
              transform: scale(2.6);
            }
          }
        }
      `}</style>
    </div>
  );
};

export default ZynnaLoadPage;