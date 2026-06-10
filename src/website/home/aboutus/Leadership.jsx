import React from "react";
import { Link } from "react-router-dom";

const Leadership = () => {
  const desktopBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781083917/WhatsApp_Image_2026-06-10_at_14.56.45_vhnqpz.jpg";

  const mobileBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781083912/WhatsApp_Image_2026-06-10_at_14.56.44_lukpnt.jpg";

 

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section >
        <picture>
          <source media="(max-width:768px)" srcSet={mobileBanner} />
          <img
            src={desktopBanner}
            alt="Zynna Journey"
            className="w-full h-[60vh] md:h-[85vh] object-cover"
          />
        </picture>
      </section>

 
    </div>
  );
};

export default Leadership;