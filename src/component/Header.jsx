import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [open, setOpen] = useState(false);

  // USELOCATION HERE
  const location = useLocation();

  // DYNAMIC LOGOS
  const logos = {
    "/":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Think_curtain.jpg_vgcrjk.jpg",

    "/curtains":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Think_curtain.jpg_vgcrjk.jpg",

    "/textiles":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Textiles.jpg_cb1ycl.jpg",

    "/home":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Home.jpg_kxsnlv.jpg",

    "/affiliate":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Affiliate_program.jpg_zqwutt.jpg",

    "/projects":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Projects.jpg_enmxdn.jpg",

    "/rsd":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777882973/Zynna_Think_curtain.jpg_vgcrjk.jpg",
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
            <div className="h-25 w-50">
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
           <li><a href="/" className="hover:opacity-70">Zynna</a></li>
          <li><a href="/curtains" className="hover:opacity-70">Zynna Curtains</a></li>
          <li><a href="/textiles" className="hover:opacity-70">Zynna Textiles</a></li>
          <li><a href="/home" className="hover:opacity-70">Zynna Home</a></li>
           <li><a href="/affiliate" className="hover:opacity-70">Zynna Affiliate</a></li>
            <li><a href="/projects" className="hover:opacity-70">Zynna Projects</a></li>
          <li><a href="/rsd" className="hover:opacity-70">RSD</a></li>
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
