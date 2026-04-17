import React, { useEffect, useState } from "react";

const ZynnaLoadPage = ({ onFinish }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [showImageInsideText, setShowImageInsideText] = useState(false);
  const [startExit, setStartExit] = useState(false);

  const firstBannerImage =
    "https://res.cloudinary.com/dp5koojwa/image/upload/v1774349304/Classical_Ivory_Royale_ced54w.jpg";

  useEffect(() => {
    const t1 = setTimeout(() => {
      setShowLogo(true);
    }, 800);

    const t2 = setTimeout(() => {
      setShowImageInsideText(true);
    }, 1600);

    const t3 = setTimeout(() => {
      setStartExit(true);
    }, 3600);

    const t4 = setTimeout(() => {
      onFinish();
    }, 4300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden pointer-events-none">
      {/* first banner already behind from start */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${firstBannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* black wipe */}
      <div
        className={`absolute inset-0 z-[2] bg-black ${
          startExit ? "zynna-black-remove" : "zynna-black-wipe"
        }`}
      />

      {/* logo */}
      {showLogo && (
        <div className="absolute inset-0 z-[3] flex items-center justify-center px-3 sm:px-4">
          <div
            className={`relative flex items-center justify-center ${
              startExit ? "zynna-logo-exit" : "zynna-logo-enter"
            }`}
          >
            {/* white text first */}
            <h1
              className={`zynna-text-base ${
                showImageInsideText ? "zynna-text-banner" : "zynna-text-white"
              }`}
              style={
                showImageInsideText
                  ? {
                      backgroundImage: `url(${firstBannerImage})`,
                    }
                  : {}
              }
            >
              ZYNNA
            </h1>
          </div>
        </div>
      )}

      <style>{`
        .zynna-black-wipe {
          transform: scaleX(0);
          transform-origin: left center;
          animation: zynnaWipeBlack 0.9s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }

        .zynna-black-remove {
          opacity: 1;
          animation: zynnaBlackRemove 0.28s linear forwards;
        }

        .zynna-logo-enter {
          opacity: 0;
          transform: scale(1.06);
          animation: zynnaLogoEnter 0.55s ease forwards;
        }

        .zynna-logo-exit {
          opacity: 1;
          transform: scale(1);
          animation: zynnaLogoExit 0.5s ease forwards;
        }

        .zynna-text-base {
          margin: 0;
          padding: 0;
          font-family: "Poppins", sans-serif;
          font-weight: 600;
          text-transform: uppercase;
          text-align: center;
          line-height: 0.86;
          white-space: nowrap;
          font-size: clamp(6rem, 22vw, 16rem);
          letter-spacing: 0.045em;
          position: relative;
          z-index: 3;
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
          transition: all 0.4s ease;
        }

        .zynna-text-white {
          color: #ffffff;
          -webkit-text-fill-color: #ffffff;
          background: none;
        }

        .zynna-text-banner {
          color: transparent;
          -webkit-text-fill-color: transparent;
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          -webkit-background-clip: text;
          background-clip: text;
        }

        @keyframes zynnaWipeBlack {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @keyframes zynnaBlackRemove {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }

        @keyframes zynnaLogoEnter {
          from {
            opacity: 0;
            transform: scale(1.06);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes zynnaLogoExit {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(1.18);
          }
        }

        @media (max-width: 1200px) {
          .zynna-text-base {
            font-size: clamp(5.2rem, 20vw, 13rem);
            letter-spacing: 0.035em;
          }
        }

        @media (max-width: 768px) {
          .zynna-text-base {
            font-size: clamp(3.8rem, 19vw, 7.2rem);
            letter-spacing: 0.02em;
            line-height: 0.92;
          }

          @keyframes zynnaLogoExit {
            from {
              opacity: 1;
              transform: scale(1);
            }
            to {
              opacity: 0;
              transform: scale(1.12);
            }
          }
        }

        @media (max-width: 480px) {
          .zynna-text-base {
            font-size: clamp(3rem, 18vw, 5.5rem);
            letter-spacing: 0.01em;
          }
        }
      `}</style>
    </div>
  );
};

export default ZynnaLoadPage;