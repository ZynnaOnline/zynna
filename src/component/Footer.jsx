import React, { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaPhoneAlt,
  FaPinterest,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaChevronDown } from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";
import { API } from "../../api";

const Footer = () => {
  const socials = [
    {
      Icon: FaInstagram,
      link: "https://www.instagram.com/zynnaofficial",
    },
    {
      Icon: FaFacebookF,
      link: "https://www.facebook.com/zynnashowroom",
    },
    {
      Icon: FaWhatsapp,
      link: "https://wa.me/918800361361",
    },
    {
      Icon: FaXTwitter,
      link: "https://x.com/zynnashowroom",
    },
    {
      Icon: FaPinterest,
      link: "https://in.pinterest.com/zynnashowroom",
    },
    {
      Icon: FaLinkedinIn,
      link: "https://www.linkedin.com/company/zynna",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim(),
    };

    if (!data.fullName || !data.email || !data.phone) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all required fields",
      });

      return;
    }

    try {
      const res = await axios.post(API.contact, data);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: res.data.message || "Enquiry submitted successfully!",
      });

      form.reset();
    } catch (error) {
      console.log("FULL ERROR:", error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Server error",
      });
    }
  };

  const [footerAboutOpen, setFooterAboutOpen] = useState(false);
  const [footerOfferingOpen, setFooterOfferingOpen] = useState(false);

  return (
    <>
      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}
      <div className="relative w-full bg-white grid grid-cols-1 lg:grid-cols-2 pt-10 pb-10">

        {/* =====================================================
            LEFT SIDE
        ===================================================== */}
        <div className="bg-white border-b lg:border-b-0 lg:border-r border-[#e5e5e5] px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-16 flex flex-col justify-between">

          <div>

            <p className="text-[30px] tracking-[0.35em] uppercase text-[#6f232a]/70 mb-5">
              Zynna
            </p>

            <h2 className="playfair text-[#111111] text-[30px] sm:text-[38px] lg:text-[52px] leading-[1.1] font-medium">
              Crafted Luxury <br />
              For Refined Spaces.
            </h2>

            <div className="w-20 h-[1px] bg-[#6f232a] my-6"></div>

            <p className="text-[#111111]/70 text-[14px] sm:text-[15px] leading-7 max-w-[500px]">
              Connect with our team to explore bespoke curtains,
              luxury textiles and curated interior solutions
              tailored for exceptional living spaces.
            </p>

          </div>

          {/* BOTTOM TEXT */}
          <div className="pt-8 lg:pt-14">
            <p className="text-[#6f232a] text-[11px] sm:text-sm tracking-[0.2em] uppercase">
              Luxury Furnishing Ecosystem
            </p>
          </div>

        </div>


        {/* =====================================================
            RIGHT SIDE
        ===================================================== */}
        <div className="relative bg-white px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-16">

          {/* FORM HEADING */}
          <div className="mb-8">

            <p className="text-[11px] tracking-[0.3em] uppercase text-[#6f232a]/70 mb-4">
              Enquiry Form
            </p>

            <h3 className="playfair text-[#111111] text-[28px] sm:text-[34px] leading-tight">
              Tell Us About <br className="hidden sm:block" />
              Your Requirement
            </h3>

          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* FULL NAME */}
            <div>
              <label className="block text-sm text-[#111111]/70 mb-3">
                Full Name <span className="text-red-600">*</span>
              </label>

              <input
                type="text"
                name="fullName"
                required
                placeholder="Enter your full name"
                className="
                  w-full
                  border-b
                  border-[#d7d7d7]
                  bg-transparent
                  px-0
                  py-4
                  text-[#111111]
                  placeholder:text-[#111111]/35
                  outline-none
                  focus:border-[#6f232a]
                  invalid:border-red-600
                  transition-all
                "
              />
            </div>


            {/* EMAIL */}
            <div>
              <label className="block text-sm text-[#111111]/70 mb-3">
                Email Address <span className="text-red-600">*</span>
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email address"
                className="
                  w-full
                  border-b
                  border-[#d7d7d7]
                  bg-transparent
                  px-0
                  py-4
                  text-[#111111]
                  placeholder:text-[#111111]/35
                  outline-none
                  focus:border-[#6f232a]
                  invalid:border-red-600
                  transition-all
                "
              />
            </div>


            {/* PHONE */}
            <div>
              <label className="block text-sm text-[#111111]/70 mb-3">
                Phone Number <span className="text-red-600">*</span>
              </label>

              <input
                type="tel"
                name="phone"
                required
                placeholder="Enter your phone number"
                className="
                  w-full
                  border-b
                  border-[#d7d7d7]
                  bg-transparent
                  px-0
                  py-4
                  text-[#111111]
                  placeholder:text-[#111111]/35
                  outline-none
                  focus:border-[#6f232a]
                  invalid:border-red-600
                  transition-all
                "
              />
            </div>


            {/* MESSAGE */}
            <div>
              <label className="block text-sm text-[#111111]/70 mb-3">
                Project Requirement
              </label>

              <textarea
                name="message"
                placeholder="Tell us about your space or project..."
                className="
                  w-full
                  border-b
                  border-[#d7d7d7]
                  bg-transparent
                  px-0
                  py-4
                  h-28
                  resize-none
                  text-[#111111]
                  placeholder:text-[#111111]/35
                  outline-none
                  focus:border-[#6f232a]
                  transition-all
                "
              />
            </div>


            {/* BUTTON */}
            <div className="pt-4">
              <button
                type="submit"
                className="
                  w-full
                  sm:w-auto
                  bg-[#6f232a]
                  text-white
                  px-10
                  py-4
                  rounded-full
                  text-sm
                  tracking-[0.18em]
                  uppercase
                  hover:opacity-90
                  transition-all
                  duration-300
                "
              >
                Submit Enquiry
              </button>
            </div>

          </form>

        </div>
      </div>


      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="w-full bg-[#f7f6f2] text-[#6f6870] border-t border-[#e4e2de]">

        {/* =====================================================
            FOOTER CONTENT
        ===================================================== */}
        <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 py-14 lg:py-16">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-10 xl:gap-x-16 gap-y-12">


            {/* =================================================
                ZYNNA / ABOUT US
            ================================================= */}
            <div>

              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#77737a] mb-7">
                About Us
              </h3>

              <div className="space-y-4 text-[11px] sm:text-xs">

                {/* ZYNNA */}
                <a
                  href="/"
                  className="
                    block
                    hover:text-black
                    transition
                  "
                >
                  Zynna
                </a>


                {/* ABOUT US */}
                <div>

                  <button
                    onClick={() =>
                      setFooterAboutOpen(!footerAboutOpen)
                    }
                    className="
                      w-full
                      flex
                      items-center
                      justify-between
                      text-left
                      hover:text-black
                      transition
                    "
                  >

                    <span>About Us</span>

                    <FaChevronDown
                      className={`
                        text-[9px]
                        transition-transform
                        duration-300
                        lg:hidden
                        ${
                          footerAboutOpen
                            ? "rotate-180"
                            : ""
                        }
                      `}
                    />

                  </button>


                  {/* MOBILE ABOUT MENU */}
                  <div
                    className={`
                      overflow-hidden
                      transition-all
                      duration-500
                      lg:max-h-none
                      lg:mt-4
                      ${
                        footerAboutOpen
                          ? "max-h-60 mt-4"
                          : "max-h-0 lg:max-h-none"
                      }
                    `}
                  >

                    <div className="pl-3 lg:pl-0 space-y-3 text-[11px] text-[#77737a]">

                      <a
                        href="/about/vision"
                        className="block hover:text-black transition"
                      >
                        Our Vision
                      </a>

                      <a
                        href="/about/journey"
                        className="block hover:text-black transition"
                      >
                        Our Journey
                      </a>

                      <a
                        href="/about/leadership"
                        className="block hover:text-black transition"
                      >
                        Our Leadership
                      </a>

                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                ZYNNA OFFERINGS
            ================================================= */}
            <div>

              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#77737a] mb-7">
                Zynna Offerings
              </h3>

              <div className="space-y-4 text-[11px] sm:text-xs">

                {/* OFFERINGS BUTTON */}
                <button
                  onClick={() =>
                    setFooterOfferingOpen(!footerOfferingOpen)
                  }
                  className="
                    lg:hidden
                    w-full
                    flex
                    items-center
                    justify-between
                    text-left
                    hover:text-black
                    transition
                  "
                >

                  <span>Products & Services</span>

                  <FaChevronDown
                    className={`
                      text-[9px]
                      transition-transform
                      duration-300
                      ${
                        footerOfferingOpen
                          ? "rotate-180"
                          : ""
                      }
                    `}
                  />

                </button>


                {/* OFFERINGS */}
                <div
                  className={`
                    overflow-hidden
                    transition-all
                    duration-500
                    lg:max-h-none
                    ${
                      footerOfferingOpen
                        ? "max-h-96 mt-4"
                        : "max-h-0 lg:max-h-none lg:mt-0"
                    }
                  `}
                >

                  <div className="space-y-4">

                    <a
                      href="/curtains"
                      className="block hover:text-black transition"
                    >
                      Curtains
                    </a>

                    <a
                      href="/textiles"
                      className="block hover:text-black transition"
                    >
                      Textiles
                    </a>

                    <a
                      href="/projects"
                      className="block hover:text-black transition"
                    >
                      Projects
                    </a>

                    <a
                      href="/home"
                      className="block hover:text-black transition"
                    >
                      Home
                    </a>

                    <a
                      href="/affiliate"
                      className="block hover:text-black transition"
                    >
                      Affiliate
                    </a>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                RSD / MEDIA / CAREER
            ================================================= */}
            <div>

              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#77737a] mb-7">
                More
              </h3>

              <div className="space-y-5 text-[11px] sm:text-xs">

                {/* RSD */}
                <a
                  href="/rsd"
                  className="
                    block
                    hover:text-black
                    transition
                  "
                >
                  RSD
                </a>


                {/* MEDIA */}
                <a
                  href="/media"
                  className="
                    block
                    hover:text-black
                    transition
                  "
                >
                  Media
                </a>


                {/* CAREER */}
                <a
                  href="/career"
                  className="
                    block
                    hover:text-black
                    transition
                  "
                >
                  Career
                </a>

              </div>

            </div>


            {/* =================================================
                ADDRESS / CONTACT
            ================================================= */}
            <div>

              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#77737a] mb-7">
                Contact Us
              </h3>

              <address className="not-italic text-[11px] sm:text-xs leading-6">

                <p className="mb-5">
                  S-56/20, DLF Phase-III
                  <br />
                  Gurgaon, India-122002
                </p>


                <p className="mb-4">
                  Email:
                  <a
                    href="mailto:info@zynna.in"
                    className="
                      ml-2
                      hover:text-black
                      transition
                    "
                  >
                    info@zynna.in
                  </a>
                </p>


                <a
                  href="tel:+918800361361"
                  className="
                    flex
                    items-center
                    gap-2
                    hover:text-black
                    transition
                  "
                >

                  <FaPhoneAlt className="text-[10px]" />

                  <span>
                    8800361361
                  </span>

                </a>

              </address>

            </div>


            {/* =================================================
                NEWSLETTER
            ================================================= */}
            <div>

              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#77737a] mb-7">
                Subscribe to Newsletter
              </h3>


              <form className="space-y-6">

                <input
                  type="email"
                  placeholder="Email"
                  className="
                    w-full
                    h-9
                    border
                    border-[#8d8a8e]
                    rounded-md
                    bg-transparent
                    px-3
                    text-xs
                    text-gray-700
                    placeholder:text-[#77737a]
                    outline-none
                    focus:border-black
                    transition
                  "
                />


                <button
                  type="submit"
                  className="
                    w-full
                    h-9
                    border
                    border-[#8d8a8e]
                    rounded-md
                    bg-transparent
                    text-xs
                    text-[#77737a]
                    hover:bg-[#77737a]
                    hover:text-white
                    transition
                  "
                >
                  Submit
                </button>

              </form>


              {/* FIND US */}
              <div className="mt-6">

                <h3 className="text-[10px] uppercase tracking-[0.08em] text-[#77737a] mb-4">
                  Find Us On
                </h3>


                <div className="flex items-center gap-4">

                  {socials.map(({ Icon, link }, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-[#77737a]
                        hover:text-black
                        hover:scale-110
                        transition
                      "
                    >
                      <Icon className="text-base" />
                    </a>
                  ))}

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              GOOGLE MAP
          ================================================= */}
          <div className="mt-14 pt-8 border-t border-[#dedcd7]">

            <div className="w-full h-[220px] sm:h-[280px] overflow-hidden">

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.751809215445!2d77.10073927554767!3d28.487020175744558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1ecd4521ec9f%3A0x6c87dc1abbb530c6!2sZynna!5e0!3m2!1sen!2sin!4v1779101011501!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className="w-full h-full"
              />

            </div>

          </div>

        </div>


        {/* =====================================================
            BOTTOM
        ===================================================== */}
        <div className="border-t border-[#dedcd7] bg-[#f7f6f2]">

          <div
            className="
              max-w-[1800px]
              mx-auto
              px-6
              sm:px-10
              lg:px-16
              xl:px-20
              py-5
              flex
              flex-col
              sm:flex-row
              items-center
              justify-between
              gap-4
            "
          >

            <p className="text-[10px] text-[#77737a]">
              Zynna.in © 2026
            </p>


            <div className="flex items-center gap-5">

              {socials.map(({ Icon, link }, i) => {

                const colors = [
                  "#E4405F",
                  "#1877F2",
                  "#25D366",
                  "#000000",
                  "#E60023",
                  "#0A66C2",
                ];

                return (
                  <a
                    key={i}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Social Media"
                    className="hover:scale-110 transition"
                  >

                    <Icon
                      className="text-base"
                      style={{ color: colors[i] }}
                    />

                  </a>
                );
              })}

            </div>

          </div>

        </div>

      </footer>


      {/* =========================================================
          WHATSAPP FLOATING BUTTON
      ========================================================= */}
      <a
        href="https://wa.me/918800361361"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="
          fixed
          right-5
          bottom-5
          z-50
          w-10
          h-10
          sm:w-11
          sm:h-11
          rounded-full
          bg-[#25D366]
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          hover:scale-110
          transition-transform
          duration-300
        "
      >
        <FaWhatsapp className="text-xl sm:text-2xl" />
      </a>

    </>
  );
};

export default Footer;