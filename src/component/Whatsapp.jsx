import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const Whatsapp = () => {
  const phoneNumber = "918800361361";

  const message = encodeURIComponent(
    "Hello, I would like to know more about Zynna."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="
        fixed
        right-5
        bottom-5
        md:right-7
        md:bottom-7
        z-[9999]
        flex
        items-center
        justify-center
        w-14
        h-14
        md:w-16
        md:h-16
        rounded-full
        bg-[#25D366]
        text-white
        shadow-lg
        hover:scale-110
        transition-all
        duration-300
      "
    >
      <FaWhatsapp className="text-[30px] md:text-[34px]" />

      {/* Pulse */}
      <span
        className="
          absolute
          inset-0
          rounded-full
          bg-[#25D366]
          opacity-30
          animate-ping
          -z-10
        "
      />
    </a>
  );
};

export default Whatsapp;