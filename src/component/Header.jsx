import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaExternalLinkAlt,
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
      "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194976/Zynna_Think_Curtains._Think_zynna_hyahqi.png",
  };

  // CURRENT PAGE LOGO
  const currentLogo = logos[location.pathname] || logos["/"];

  // MENU ITEMS
  const menuItems = [
    { name: "Why Zynna", path: "/vision" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Bespokes", path: "/bespokes" },
    { name: "Curtains", path: "/curtains" },
    { name: "Textiles", path: "/textiles" },
    { name: "Homes", path: "/home" },
    { name: "Commercial", path: "/commercial" },

    {
      name: "Consultancy",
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

        {/* ================= TOP ANNOUNCEMENT BAR ================= */}
        <div className="w-full bg-[#f8f5ef] border-b border-gray-200">
          <div className="
            relative
            max-w-[1800px]
            mx-auto
            min-h-[58px]
            px-4 md:px-10
            py-2
            flex
            flex-col
            sm:flex-row
            items-center
            justify-between
            gap-3
          ">

            {/* BRAND MESSAGE AND PHONE */}
            <div className="
              flex
              flex-col
              sm:flex-row
              items-center
              justify-center
              gap-1
              sm:gap-3
              text-center
              sm:text-left
            ">

              <p className="
                text-[11px]
                sm:text-xs
                md:text-sm
                text-gray-600
                tracking-wide
                whitespace-nowrap
              ">
                Think Curtains . Think Zynna
                <sup className="text-[8px] sm:text-[9px]">TM</sup>

                <span className="hidden sm:inline">
                  &nbsp;&nbsp; India &nbsp; | &nbsp;
                </span>
              </p>

              <a
                href="tel:+918800361361"
                className="
                  text-[11px]
                  sm:text-xs
                  font-semibold
                  text-[#832a32]
                  hover:text-[#4d4d4d]
                  transition
                  whitespace-nowrap
                "
              >
                +91 8800361361
              </a>

            </div>

            {/* ================= WEBSITE BUTTONS ================= */}
            <div className="
              w-full
              sm:w-auto
              flex
              flex-row
              items-center
              justify-center
              gap-3
              sm:gap-4
              shrink-0
            ">

              {/* ZYNNA ONLINE BUTTON */}
              <a
                href="https://zynnaonline.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  flex
                  flex-1
                  sm:flex-none
                  items-center
                  justify-center
                  gap-2
                  min-h-[38px]
                  px-3
                  sm:px-5
                  py-2
                  rounded-lg
                  bg-[#832a32]
                  text-white
                  text-[10px]
                  sm:text-xs
                  font-bold
                  tracking-wide
                  uppercase
                  whitespace-nowrap
                  shadow-sm
                  border
                  border-[#832a32]
                  transition-all
                  duration-300
                  hover:bg-[#4a3428]
                  hover:border-[#4a3428]
                  hover:shadow-md
                  hover:-translate-y-0.5
                "
              >
                Zynna Online

                <FaExternalLinkAlt className="
                  text-[9px]
                  shrink-0
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                " />
              </a>

              {/* DECOR GUILDD BUTTON */}
              <a
                href="https://decorguildd.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  flex
                  flex-1
                  sm:flex-none
                  items-center
                  justify-center
                  gap-2
                  min-h-[38px]
                  px-3
                  sm:px-5
                  py-2
                  rounded-lg
                  bg-[#87AE73]
                  text-white
                  text-[10px]
                  sm:text-xs
                  font-bold
                  tracking-wide
                  uppercase
                  whitespace-nowrap
                  shadow-sm
                  border
                  border-[#87AE73]
                  transition-all
                  duration-300
                  hover:bg-[#87AE73]
                  hover:border-[#87AE73]
                  hover:text-white
                  active:bg-[#87AE73]
                  active:border-[#87AE73]
                  focus:bg-[#87AE73]
                  focus:border-[#87AE73]
                  focus:outline-none
                  hover:shadow-md
                  hover:-translate-y-0.5
                "
                style={{
                  backgroundColor: "#87AE73",
                  borderColor: "#87AE73",
                  color: "#ffffff",
                }}
              >
                Decor Guildd

                <FaExternalLinkAlt className="
                  text-[9px]
                  shrink-0
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                " />
              </a>

            </div>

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
              <div className="h-[70px] md:h-[115px] w-[150px] md:w-[200px]">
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
                  text-[8px] md:text-[15px]
                  font-medium
                  px-4 md:px-4
                  py-2 md:py-2.5
                  rounded-xl
                  hover:bg-[#333]
                  transition
                  whitespace-nowrap
                "
              >
                Book Your Consultation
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
          inset-y-0
          right-0
          h-[100dvh]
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
          overflow-hidden
          flex
          flex-col
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
        aria-label="Main Navigation"
      >

        {/* ================= CLOSE MENU ================= */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Menu"
          className="
            absolute
            top-6
            right-5
            z-20
            text-xl
            text-gray-600
            hover:text-black
            transition
          "
        >
          <FaTimes />
        </button>

        {/* ================= MOBILE LOGO ================= */}
        <div className="shrink-0 px-5">
          <div className="h-[110px] w-[150px]">
            <img
              src={currentLogo}
              alt="Zynna"
              className="
                h-full
                w-full
                object-contain
                object-left
              "
            />
          </div>
        </div>

        {/* ================= MENU SCROLL AREA ================= */}
        <div
          className="
            flex-1
            min-h-0
            overflow-y-auto
            overflow-x-hidden
            overscroll-contain
            px-5
            pb-8
            pt-3
          "
        >
          <ul className="space-y-0">

            {menuItems.map((item) => (
              <li
                key={item.name}
                className="
                  border-b
                  border-[#832a32]/10
                "
              >

                {/* ================= MAIN MENU ITEM ================= */}
                <Link
                  to={item.path}
                  onClick={() => {
                    if (!item.children) {
                      setOpen(false);
                    }
                  }}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    py-5
                    text-lg
                    font-medium
                    leading-none
                    hover:opacity-70
                    transition
                  "
                >
                  <span>{item.name}</span>

                  {/* Arrow / Plus */}
                  {item.children && (
                    <span
                      className="
                        ml-4
                        shrink-0
                        text-sm
                        font-normal
                      "
                    >
                      +
                    </span>
                  )}
                </Link>

                {/* ================= SUB MENU ================= */}
                {item.children && (
                  <div
                    className="
                      pb-5
                      pl-3
                      pr-2
                      space-y-3
                    "
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        to={child.path}
                        onClick={() => setOpen(false)}
                        className="
                          block
                          py-1
                          text-base
                          font-normal
                          leading-relaxed
                          text-[#832a32]
                          hover:opacity-70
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
        </div>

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
