import React, { useEffect, useState } from "react";

const ZynnaLoadPage = ({ onFinish }) => {
  const [showBlack, setShowBlack] = useState(false);
  const [startSlider, setStartSlider] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1784203280/Gemini_Generated_Image_uxvl9fuxvl9fuxvl_pgxv0j_oftkdg.png",
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1784203280/Gemini_Generated_Image_exaw47exaw47exaw_c4fjsc_thl0ex.png",
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1784203280/Gemini_Generated_Image_lmpwizlmpwizlmpw_tl4bx0_ihb7pk.png",
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1784203280/Gemini_Generated_Image_3dec143dec143dec_wtztzr_fs1vu6.png",
  ];

  useEffect(() => {
    setShowBlack(true);

    const sliderTimer = setTimeout(() => {
      setStartSlider(true);
    }, 2000);

    return () => clearTimeout(sliderTimer);
  }, []);

  useEffect(() => {
    if (!startSlider) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev === images.length - 1) {
          clearInterval(interval);
          setTimeout(() => onFinish(), 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [startSlider, onFinish]);

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden bg-white">
      
      {/* Black wipe */}
      {showBlack && (
        <div className="absolute inset-0 bg-black black-wipe" />
      )}

      {/* Images */}
      {startSlider && (
        <img
          src={images[currentIndex]}
          alt=""
          className="absolute inset-0 w-full h-full object-contain md:object-cover bg-black"
        />
      )}

      <style>{`
        .black-wipe {
          animation: wipeBlack 2s ease forwards;
          transform-origin: right;
        }

        @keyframes wipeBlack {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </div>
  );
};

export default ZynnaLoadPage;