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
    }, 800); // after wipe starts, show logo

    const t2 = setTimeout(() => {
      setShowImageInsideText(true);
    }, 1600); // banner visible inside zynna

    const t3 = setTimeout(() => {
      setStartExit(true);
    }, 3600); // keep banner inside text for ~2 sec

    const t4 = setTimeout(() => {
      onFinish();
    }, 4300); // immediately open actual banner page

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden pointer-events-none">
      {/* white first bg */}
      <div className="absolute inset-0 z-[0] bg-white" />

      {/* actual banner already behind */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: `url(${firstBannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* black wipe overlay */}
      <div
        className={`absolute inset-0 z-[2] bg-black ${
          startExit ? "zynna-black-hide" : "zynna-black-wipe"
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
            {/* base white text */}
            <h1
              className={`zynna-text-base ${
                showImageInsideText ? "zynna-text-fade" : ""
              }`}
            >
              ZYNNA
            </h1>

            {/* image inside text */}
            <svg
              className={`absolute inset-0 h-full w-full overflow-visible ${
                showImageInsideText ? "zynna-text-image-show" : "zynna-text-image"
              }`}
              viewBox="0 0 1200 320"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <mask id="zynnaTextMask">
                  <rect width="100%" height="100%" fill="black" />
                  <text
                    x="50%"
                    y="54%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    className="zynna-svg-text"
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    ZYNNA
                  </text>
                </mask>
              </defs>

              <image
                href={firstBannerImage}
                x="0"
                y="0"
                width="1200"
                height="320"
                preserveAspectRatio="xMidYMid slice"
                mask="url(#zynnaTextMask)"
              />
            </svg>
          </div>
        </div>
      )}

      <style>{`
        .zynna-black-wipe {
          transform: scaleX(0);
          transform-origin: left center;
          animation: zynnaWipeBlack 0.9s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }

        .zynna-black-hide {
          animation: zynnaBlackHide 0.45s ease forwards;
        }

        .zynna-logo-enter {
          opacity: 0;
          transform: scale(1.06);
          animation: zynnaLogoEnter 0.55s ease forwards;
        }

        .zynna-logo-exit {
          opacity: 1;
          transform: scale(1);
          animation: zynnaLogoExit 0.55s ease forwards;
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
          color: #ffffff;
          font-size: clamp(6rem, 22vw, 16rem);
          letter-spacing: 0.045em;
          position: relative;
          z-index: 2;
          transition: opacity 0.45s ease;
        }

        .zynna-text-fade {
          opacity: 0;
        }

        .zynna-text-image {
          opacity: 0;
          transition: opacity 0.45s ease;
          z-index: 3;
        }

        .zynna-text-image-show {
          opacity: 1;
          transition: opacity 0.45s ease;
          z-index: 3;
        }

        .zynna-svg-text {
          font-size: 220px;
          letter-spacing: 18px;
        }

        @keyframes zynnaWipeBlack {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @keyframes zynnaBlackHide {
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
            transform: scale(1.45);
          }
        }

        @media (max-width: 1200px) {
          .zynna-text-base {
            font-size: clamp(5.2rem, 20vw, 13rem);
          }

          .zynna-svg-text {
            font-size: 190px;
            letter-spacing: 14px;
          }
        }

        @media (max-width: 768px) {
          .zynna-text-base {
            font-size: clamp(3.8rem, 19vw, 7.2rem);
            letter-spacing: 0.02em;
            line-height: 0.92;
          }

          .zynna-svg-text {
            font-size: 118px;
            letter-spacing: 8px;
          }

          @keyframes zynnaLogoExit {
            from {
              opacity: 1;
              transform: scale(1);
            }
            to {
              opacity: 0;
              transform: scale(1.28);
            }
          }
        }

        @media (max-width: 480px) {
          .zynna-text-base {
            font-size: clamp(3rem, 18vw, 5.5rem);
            letter-spacing: 0.01em;
          }

          .zynna-svg-text {
            font-size: 94px;
            letter-spacing: 5px;
          }
        }
      `}</style>
    </div>
  );
};

export default ZynnaLoadPage;