import React, { useEffect, useState } from "react";

const ZynnaLoadPage = ({ onFinish }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [showBannerInText, setShowBannerInText] = useState(false);
  const [startPop, setStartPop] = useState(false);

  const firstBannerImage =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273879/zynna_curtain_1_tbqasg.png";

  useEffect(() => {
    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 2000);

    const bannerTextTimer = setTimeout(() => {
      setShowBannerInText(true);
    }, 3000);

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
      {/* Banner image behind */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${firstBannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* White start */}
      <div className="absolute inset-0 z-[2] bg-white zynna-white-start" />

      {/* Black wipe */}
      <div
        className={`absolute inset-0 z-[3] zynna-black ${
          startPop ? "zynna-black-fade" : ""
        }`}
      />

      {/* Logo */}
      {showLogo && (
        <div className="absolute inset-0 z-[4] flex items-center justify-center px-2 overflow-hidden">
          <h1
            onAnimationEnd={handleAnimationEnd}
            className={`
              zynna-logo

              font-serif
              font-semibold
              uppercase
              text-center
              antialiased

              tracking-[0.14em]
              leading-[0.88]

              text-[clamp(6.5rem,23vw,16rem)]
              max-md:text-[clamp(4.2rem,19vw,7.5rem)]
              max-[480px]:text-[clamp(3.2rem,21vw,5.8rem)]

              ${showBannerInText ? "zynna-logo-filled" : ""}
              ${startPop ? "zynna-logo-pop" : ""}
            `}
            style={{
              backgroundImage: showBannerInText
                ? `url(${firstBannerImage})`
                : "none",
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

          font-family: "Playfair Display", serif;
          font-optical-sizing: auto;
          font-style: normal;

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

          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .zynna-logo-filled {
          color: transparent !important;
          -webkit-text-fill-color: transparent !important;
          -webkit-background-clip: text !important;
          background-clip: text !important;
        }

        .zynna-logo-pop {
          animation: zynnaLogoPopOut 1.15s
            cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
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

        @media (max-width: 480px) {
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