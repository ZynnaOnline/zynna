import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
const [offeringOpen, setOfferingOpen] = useState(false);

  // USELOCATION HERE
  const location = useLocation();

  // DYNAMIC LOGOS
  const logos = {
    "/":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077126/Zynna_Think_Curtains._Think_zynna_hyahqi.png",

    "/curtains":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077126/Zynna_Think_Curtains._Think_zynna_hyahqi.png",

    "/textiles":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077126/Zynna_Textiles_logo_tol17r.png",

    "/home":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077116/Zynna_Home_logo_fo1wps.png",

    "/affiliate":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077116/Zynna_Affiliate_Program_logo_aj8mdz.png",

    "/projects":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077125/Zynna_Project_logo_botpuw.png",

    "/rsd":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077126/Zynna_Think_Curtains._Think_zynna_hyahqi.png",
  };

  // CURRENT PAGE LOGO
  const currentLogo = logos[location.pathname] || logos["/"];

  return (
    <>
      <header className="w-full bg-white text-[#832a32]">
        {/* TOP BAR */}
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* LOGO */}
          <a href="/" aria-label="Zynna Home" className="block">
            <div className="h-30 w-60">
              <img
                src={currentLogo}
                alt="Zynna"
                className="h-full w-full object-contain"
              />
            </div>
          </a>

          {/* MENU BUTTON */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open Menu"
            className="flex items-center gap-3 text-lg hover:opacity-80"
          >
            <span className="tracking-wide">Menu</span>
            <FaBars className="text-xl" />
          </button>
        </div>

        {/* DIVIDER LINE */}
        <div className="w-full h-px bg-white/40" />
      </header>

      {/* SLIDE MENU */}
      <nav
        className={`fixed top-0 right-0 h-full w-64 bg-white text-[#832a32] z-50
        transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Main Navigation"
      >
        {/* CLOSE */}
        <button
          onClick={() => setOpen(false)}
          aria-label="Close Menu"
          className="absolute top-6 right-6 text-2xl hover:opacity-70"
        >
          <FaTimes />
        </button>

  
         {/* MENU LINKS */}
<ul className="mt-20 px-8 space-y-6 text-lg">

    {/* Zynna */}
  <li className="border-b border-[#832a32]/10 pb-4">
    <a
      href="/"
      className="text-xl font-medium hover:opacity-70 block"
    >
     Zynna
    </a>
  </li>

  {/* About Us */}
  <li className="border-b border-[#832a32]/10 pb-4">

    <button
      onClick={() => setAboutOpen(!aboutOpen)}
      className="w-full flex items-center justify-between text-xl font-medium"
    >
      <span>About Us</span>

      <FaChevronDown
        className={`transition-transform duration-300 ${
          aboutOpen ? "rotate-180" : ""
        }`}
      />
    </button>

    <div
      className={`overflow-hidden transition-all duration-500 ${
        aboutOpen ? "max-h-60 mt-4" : "max-h-0"
      }`}
    >
      <div className="pl-4 space-y-3 text-base text-[#832a32]/80">

        <a href="/about/vision" className="block hover:opacity-70">
          Our Vision
        </a>

        <a href="/about/journey" className="block hover:opacity-70">
          Our Journey
        </a>

        <a href="/about/leadership" className="block hover:opacity-70">
          Our Leadership
        </a>

      </div>
    </div>

  </li>

  {/* OFFERINGS */}
  <li className="border-b border-[#832a32]/10 pb-4">

    <button
      onClick={() => setOfferingOpen(!offeringOpen)}
      className="w-full flex items-center justify-between text-xl font-medium"
    >
      <span>Zynna Offerings</span>

      <FaChevronDown
        className={`transition-transform duration-300 ${
          offeringOpen ? "rotate-180" : ""
        }`}
      />
    </button>

    <div
      className={`overflow-hidden transition-all duration-500 ${
        offeringOpen ? "max-h-60 mt-4" : "max-h-0"
      }`}
    >
      <div className="pl-4 space-y-3 text-base text-[#832a32]/80">

        <a href="/curtains" className="block hover:opacity-70">
          Curtains
        </a>

        <a href="/textiles" className="block hover:opacity-70">
          Textiles
        </a>

        <a href="/projects" className="block hover:opacity-70">
          Projects
        </a>

        <a href="/home" className="block hover:opacity-70">
          Home
        </a>

        <a href="/affiliate" className="block hover:opacity-70">
          Affiliate
        </a>

      </div>
    </div>

  </li>

  {/* RSD */}
  <li className="border-b border-[#832a32]/10 pb-4">
    <a
      href="/rsd"
      className="text-xl font-medium hover:opacity-70 block"
    >
      RSD
    </a>
  </li>

  {/* MEDIA */}
  <li className="border-b border-[#832a32]/10 pb-4">
    <a
      href="/media"
      className="text-xl font-medium hover:opacity-70 block"
    >
      Media
    </a>
  </li>

  {/* CAREER */}
  <li>
    <a
      href="/career"
      className="text-xl font-medium hover:opacity-70 block"
    >
      Career
    </a>
  </li>

</ul>



      </nav>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Header;
