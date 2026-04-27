import React, { useEffect, useState } from "react";

const banners = [
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273877/WhatsApp_Image_2026-04-27_at_12.27.12_PM_nksegy.jpg",
];

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full h-[60vh] sm:h-[65vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-black">
      <div className="w-full h-full relative">
        <img
          src={banners[currentIndex]}
          alt="banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Banner;