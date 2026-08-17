import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaGlobe,
  FaUser,
  FaShoppingBag,
  FaSearch,
} from "react-icons/fa";

const Header = () => {
  const [open, setOpen] = useState(false);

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

  const menuItems = [
    { name: "Why Zynna", path: "/about/vision" },
    { name: "Portfolio", path: "/projects" },
    { name: "Bespokes", path: "/bespokes" },
    { name: "Curtains", path: "/curtains" },
    { name: "Textiles", path: "/textiles" },
    { name: "Homes", path: "/home" },
    { name: "Commercial", path: "/commercial" },
    { name: "Consultancy", path: "/consultancy" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className="w-full bg-white text-[#832a32]">

        {/* TOP BAR */}
        <div className="w-full bg-[#faf9f5] border-b border-gray-200">
          <div className="relative max-w-[1800px] mx-auto h-[40px] px-5 md:px-10 flex items-center justify-center">

            <p className="text-[11px] sm:text-xs md:text-sm text-gray-500 tracking-wide text-center">
              Get in touch with our Relationship Managers on
              <span className="hidden sm:inline"> &nbsp;&nbsp; India </span>
              <span className="font-medium text-gray-700">
                +91 92255 55559
              </span>

              <span className="hidden sm:inline">
                &nbsp;&nbsp;&nbsp; UAE{" "}
              </span>

              <span className="font-medium text-gray-700">
                +971 55 709 3439
              </span>
            </p>

            {/* CLOSE */}
            <button
              className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
              aria-label="Close"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>
        </div>

        {/* MAIN HEADER */}
        <div className="w-full border-b border-gray-200">
          <div className="max-w-[1800px] mx-auto h-[72px] md:h-[74px] px-5 md:px-10 flex items-center justify-between">

            {/* LOGO */}
            <Link to="/" aria-label="Zynna Home" className="block">
              <div className="h-[80px] md:h-[100px] w-[180px] md:w-[200px]">
                <img
                  src={currentLogo}
                  alt="Zynna"
                  className="h-full w-full object-contain object-left"
                />
              </div>
            </Link>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4 md:gap-6">

              {/* APPOINTMENT */}
              <button
                className="
                  hidden sm:block
                  bg-[#4d4d4d]
                  text-white
                  text-[10px] md:text-[11px]
                  font-medium
                  px-6 md:px-8
                  py-3 md:py-3.5
                  rounded-xl
                  hover:bg-[#333]
                  transition
                  whitespace-nowrap
                "
              >
                Request for Appointment
              </button>

              {/* CALENDAR */}
              <button
                className="hidden md:block text-gray-700 hover:text-black transition"
                aria-label="Calendar"
              >
                <FaCalendarAlt className="text-xl" />
              </button>

              {/* LOCATION */}
              <button
                className="hidden md:block text-gray-700 hover:text-black transition"
                aria-label="Location"
              >
                <FaMapMarkerAlt className="text-xl" />
              </button>

              {/* LANGUAGE */}
              <button
                className="hidden md:block text-gray-700 hover:text-black transition"
                aria-label="Language"
              >
                <FaGlobe className="text-xl" />
              </button>

              {/* MOBILE MENU */}
              <button
                onClick={() => setOpen(true)}
                className="md:hidden text-gray-700 hover:text-black transition"
                aria-label="Open Menu"
              >
                <FaBars className="text-xl" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:block w-full border-b border-gray-200">
          <div className="max-w-[1800px] mx-auto px-5 md:px-10">

            <div className="min-h-[50px] flex items-center justify-between gap-6">

              {/* SHOP */}
              <Link
                to="/"
                className="
                  text-[12px]
                  tracking-wide
                  text-gray-700
                  hover:text-[#832a32]
                  transition
                  whitespace-nowrap
                "
              >
                SHOP
              </Link>

              {/* NAV ITEMS */}
              <nav className="flex items-center gap-5 lg:gap-7 xl:gap-8">

                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="
                      text-[11px]
                      lg:text-[12px]
                      uppercase
                      tracking-wide
                      text-gray-700
                      hover:text-[#832a32]
                      transition
                      whitespace-nowrap
                    "
                  >
                    {item.name}
                  </Link>
                ))}

              </nav>

              {/* SEARCH + USER + BAG */}
              <div className="flex items-center gap-4">

                {/* SEARCH */}
                <div className="hidden lg:flex items-center w-[165px] xl:w-[175px] h-[36px] border border-gray-500 rounded-full px-3">
                  <FaSearch className="text-gray-600 text-sm mr-2" />

                  <input
                    type="text"
                    placeholder="Search ..."
                    className="
                      w-full
                      outline-none
                      bg-transparent
                      text-xs
                      text-gray-700
                      placeholder:text-gray-400
                    "
                  />
                </div>

                {/* USER */}
                <button
                  className="text-gray-600 hover:text-black transition"
                  aria-label="Account"
                >
                  <FaUser className="text-lg" />
                </button>

                {/* BAG */}
                <button
                  className="text-gray-600 hover:text-black transition"
                  aria-label="Shopping Bag"
                >
                  <FaShoppingBag className="text-lg" />
                </button>

              </div>
            </div>
          </div>
        </div>

        {/* MOBILE APPOINTMENT */}
        <div className="md:hidden px-5 py-3 border-b border-gray-200">
          <button
            className="
              w-full
              bg-[#4d4d4d]
              text-white
              text-xs
              font-medium
              py-3
              rounded-lg
              hover:bg-[#333]
              transition
            "
          >
            Request for Appointment
          </button>
        </div>
      </header>

      {/* MOBILE SLIDE MENU */}
      <nav
        className={`
          fixed
          top-0
          right-0
          h-full
          w-[300px]
          max-w-[85vw]
          bg-white
          text-[#832a32]
          z-50
          shadow-2xl
          transform
          transition-transform
          duration-300
          ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
        aria-label="Main Navigation"
      >

        {/* CLOSE */}
        <button
          onClick={() => setOpen(false)}
          aria-label="Close Menu"
          className="
            absolute
            top-6
            right-6
            text-xl
            text-gray-600
            hover:text-black
            transition
          "
        >
          <FaTimes />
        </button>

        {/* MOBILE LOGO */}
        <div className="px-7 pt-7">
          <div className="h-[55px] w-[160px]">
            <img
              src={currentLogo}
              alt="Zynna"
              className="h-full w-full object-contain object-left"
            />
          </div>
        </div>

        {/* MOBILE MENU LINKS */}
        <ul className="mt-10 px-7 space-y-0">

          {menuItems.map((item) => (
            <li
              key={item.name}
              className="border-b border-[#832a32]/10"
            >
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className="
                  flex
                  items-center
                  justify-between
                  py-5
                  text-lg
                  font-medium
                  hover:opacity-70
                  transition
                "
              >
                <span>{item.name}</span>
              </Link>
            </li>
          ))}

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