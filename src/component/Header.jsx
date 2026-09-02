import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSearch,
} from "react-icons/fa";

import Form from "./Form";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // USELOCATION
  const location = useLocation();

  // LOGOS
  const logos = {
    "/":
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781077126/Zynna_Think_Curtains._Think_zynna_hyahqi.png",
  };

  // CURRENT PAGE LOGO
  const currentLogo = logos[location.pathname] || logos["/"];

  // MENU ITEMS
  // MENU ITEMS
  const menuItems = [
    { name: "Why Zynna", path: "/about/vision" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Bespokes", path: "/bespokes" },
    { name: "Curtains", path: "/curtains" },
    { name: "Textiles", path: "/textiles" },
    { name: "Homes", path: "/home" },
    { name: "Commercial", path: "/commercial" },

    {
      name: "Consultancy",
      path: "/consultancy",
      children: [
        { name: "RSM", path: "/consultancy/rsm" },
        { name: "RSD", path: "/consultancy/rsd" },
      ],
    },

    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className="w-full bg-white text-[#832a32]">

        {/* ================= TOP BAR ================= */}
        <div className="w-full bg-[#f8f5ef] border-b border-gray-200">
          <div className="relative max-w-[1800px] mx-auto h-[40px] px-5 md:px-10 flex items-center justify-center">

            <p className="text-[11px] sm:text-xs md:text-sm text-gray-500 tracking-wide text-center">
              Think curtains think zynna
              <span className="hidden sm:inline">
                &nbsp;&nbsp; India
              </span>

              <span className="font-medium text-gray-700">
                8800361361
              </span>
            </p>

          </div>
        </div>

        {/* ================= MAIN HEADER ================= */}
        <div className="w-full border-b border-gray-200">
          <div className="max-w-[1800px] mx-auto h-[72px] md:h-[100px] px-5 md:px-10 flex items-center justify-between">

            {/* LOGO */}
            <Link
              to="/"
              aria-label="Zynna Home"
              className="block"
            >
              <div className="h-[80px] md:h-[135px] w-[180px] md:w-[300px]">
                <img
                  src={currentLogo}
                  alt="Zynna"
                  className="h-full w-full object-contain object-left"
                />
              </div>
            </Link>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4 md:gap-6">

              {/* ================= DESKTOP APPOINTMENT ================= */}
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="
                  hidden sm:block
                  bg-[#4d4d4d]
                  text-white
                  text-[8px] md:text-[18px]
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

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="
                  md:hidden
                  text-gray-700
                  hover:text-black
                  transition
                "
                aria-label="Open Menu"
              >
                <FaBars className="text-xl" />
              </button>

            </div>
          </div>
        </div>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <div className="hidden md:block w-full border-b border-gray-200">
          <div className="max-w-[1800px] mx-auto px-5 md:px-10">

            <div className="min-h-[50px] flex items-center justify-between gap-6">

              {/* NAV ITEMS */}
              <nav className="flex items-center gap-5 lg:gap-7 xl:gap-8">

                {menuItems.map((item) => (
                  <div
                    key={item.name}
                    className="relative group"
                  >
                    {/* Main Menu */}
                    <Link
                      to={item.path}
                      className="
        flex
        items-center
        gap-1
        text-[18px]
        lg:text-[14px]
        uppercase
        tracking-wide
        text-gray-700
        hover:text-[#832a32]
        transition
        whitespace-nowrap
        py-4
      "
                    >
                      {item.name}

                      {item.children && (
                        <span className="text-xs">
                          ▾
                        </span>
                      )}
                    </Link>

                    {/* Sub Menu */}
                    {item.children && (
                      <div
                        className="
          absolute
          left-0
          top-full
          hidden
          group-hover:block
          z-50
          min-w-[170px]
          bg-white
          shadow-lg
          border
          border-gray-100
          py-2
        "
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            to={child.path}
                            className="
              block
              px-5
              py-3
              text-[14px]
              uppercase
              tracking-wide
              text-gray-700
              hover:bg-gray-50
              hover:text-[#832a32]
              transition
            "
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

              </nav>

              {/* SEARCH */}
              <div className="flex items-center gap-4">

                <div
                  className="
                    hidden
                    lg:flex
                    items-center
                    w-[165px]
                    xl:w-[175px]
                    h-[36px]
                    border
                    border-gray-500
                    rounded-full
                    px-3
                  "
                >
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

              </div>
            </div>
          </div>
        </div>

        {/* ================= MOBILE APPOINTMENT ================= */}
        <div className="md:hidden px-5 py-3 border-b border-gray-200">

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="
              w-full
              bg-[#666666]
              text-white
              text-xs
              font-medium
              py-3
              rounded-lg
              hover:bg-[#4d4d4d]
              transition
            "
          >
            Request for Appointment
          </button>

        </div>

      </header>

      {/* ================= MOBILE SLIDE MENU ================= */}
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

        {/* CLOSE MENU */}
        <button
          type="button"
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
          <div className="h-[30px] w-[100px]">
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
              {/* Main Menu Item */}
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

                {item.children && (
                  <span className="text-sm">
                    +
                  </span>
                )}
              </Link>

              {/* Consultancy Sub Menu */}
              {item.children && (
                <div className="pb-4 pl-5 space-y-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.name}
                      to={child.path}
                      onClick={() => setOpen(false)}
                      className="
              block
              text-base
              text-gray-600
              hover:text-[#832a32]
              transition
            "
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}

        </ul>

      </nav>

      {/* ================= MOBILE MENU OVERLAY ================= */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* =====================================================
          APPOINTMENT FORM POPUP
      ===================================================== */}
      {showForm && (
        <div
          className="
            fixed
            inset-0
            z-[999]
            flex
            items-center
            justify-center
            bg-black/50
            px-4
            py-6
          "
          onClick={() => setShowForm(false)}
        >

          {/* FORM CONTAINER */}
          <div
            className="
              relative
              w-full
              max-w-[1280px]
              max-h-[90vh]
              overflow-y-auto
              rounded-2xl
              bg-white
              shadow-2xl
              p-5
              md:p-8
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE FORM */}
            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="Close Appointment Form"
              className="
                absolute
                right-4
                top-4
                z-10
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                bg-gray-100
                text-xl
                text-gray-600
                hover:bg-gray-200
                hover:text-black
                transition
              "
            >
              <FaTimes />
            </button>

            {/* FORM */}
            <div className="pt-3">
              <Form />
            </div>

          </div>
        </div>
      )}

    </>
  );
};

export default Header;