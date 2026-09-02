import React, { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaPhoneAlt,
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
      Icon: FaLinkedinIn,
      link: "https://www.linkedin.com/company/zynna/",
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
        text: error.response?.data?.message || error.message || "Server error",
      });
    }
  };
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [footerAboutOpen, setFooterAboutOpen] = useState(false);
  const [footerOfferingOpen, setFooterOfferingOpen] = useState(false);
  const [consultancyOpen, setConsultancyOpen] = useState(false);

  return (
    <>
      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="w-full bg-[#666666] text-[#FFFFFF] border-t border-[#e4e2de]">
        {/* =====================================================
            FOOTER CONTENT
        ===================================================== */}
        <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-10 xl:gap-x-16 gap-y-12">
            {/* =================================================
                ZYNNA / ABOUT US
            ================================================= */}
            <div>
              <h3 className="text-[20x] uppercase tracking-[0.08em] ] mb-7">
                About Us
              </h3>

              <div className="space-y-4 text-[18px] sm:text-xs">
                {/* ZYNNA */}
                <a
                  href="/"
                  className="
                    block
               
                    transition
                     text-[18px]
                  "
                >
                  Zynna
                </a>

                {/* ABOUT US */}
                <div>
                  {/* MOBILE ABOUT MENU */}
                  <div
                    className={`
                      overflow-hidden
                      transition-all
                      duration-500
                      lg:max-h-none
                      lg:mt-4
                      ${footerAboutOpen
                        ? "max-h-60 mt-4"
                        : "max-h-0 lg:max-h-none"
                      }
                    `}
                  >
                    <div className="pl-3 lg:pl-0 space-y-3 text-[18px] ">
                      <a href="/about/vision" className="block transition">
                        Our Vision
                      </a>

                      <a href="/about/journey" className="block transition">
                        Our Journey
                      </a>

                      <a href="/about/leadership" className="block  transition">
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
              <h3 className="text-[20x] uppercase tracking-[0.08em]  mb-7">
                Zynna Offerings
              </h3>

              <div className="space-y-4 text-[18px] sm:text-xs">
                {/* OFFERINGS */}
                <div
                  className={`
                    overflow-hidden
                    transition-all
                    duration-500
                    lg:max-h-none
                    ${footerOfferingOpen
                      ? "max-h-96 mt-4"
                      : "max-h-0 lg:max-h-none lg:mt-0"
                    }
                  `}
                >
                  <div className="space-y-4">
                    <a
                      href="/curtains"
                      className="block  transition text-[18px]"
                    >
                      Curtains
                    </a>

                    <a
                      href="/textiles"
                      className="block  transition text-[18px]"
                    >
                      Textiles
                    </a>

                    <a
                      href="/portfolio"
                      className="block  transition text-[18px]"
                    >
                      Portfolio
                    </a>

                    <a href="/home" className="block transition text-[18px]">
                      Home
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                RSD / MEDIA / CAREER
            ================================================= */}
            <div>
              <h3 className="text-[20px] uppercase tracking-[0.08em] mb-7">
                More
              </h3>

              <div className="space-y-5 text-[18px] sm:text-xs">
                {/* Bespokes */}
                <a
                  href="/bespokes"
                  className="
                    block
                  
                    transition
                    text-[18px]
                  "
                >
                  Bespokes
                </a>

                {/* commercial */}
                <a
                  href="/commercial"
                  className="
                    block
                  
                    transition
                    text-[18px]
                  "
                >
                  Commercial
                </a>

                {/* consultancy */}

                <div className="border-b border-[#832a32]/10 py-4">

                  {/* Consultancy + Arrow */}
                  <button
                    type="button"
                    onClick={() => setConsultancyOpen(!consultancyOpen)}
                    className="
                  w-full
                    flex
                items-center
                justify-between
                text-left
                 transition
                 text-[18px]
    "
                  >
                    <span>Consultancy</span>

                    <span
                      className={`text-sm transition-transform duration-300 ${consultancyOpen ? "rotate-180" : ""
                        }`}
                    >
                      ▼
                    </span>
                  </button>

                  {/* Sub Menu */}
                  {consultancyOpen && (
                    <div className="ml-5 mt-4 space-y-3">

                      <a
                        href="/consultancy/rsm"
                        onClick={() => setOpen(false)}
                        className="
          block
          text-[16px]
          text-gray-600
          hover:text-[#832a32]
          transition
        "
                      >
                        RSM
                      </a>

                      <a
                        href="/consultancy/rsd"
                        onClick={() => setOpen(false)}
                        className="
          block
          text-[16px]
          text-gray-600
          hover:text-[#832a32]
          transition
        "
                      >
                        RSD
                      </a>

                    </div>
                  )}

                </div>



                {/* Blogs */}
                <a
                  href="/blogs"
                  className="
                    block
                  
                    transition
                    text-[18px]
                  "
                >
                  Blogs
                </a>
              </div>
            </div>

            {/* =================================================
                ADDRESS / CONTACT
            ================================================= */}
            <div>
              <h3 className="text-[20px] uppercase tracking-[0.08em]  mb-7">
                Contact Us
              </h3>

              <address className="not-italic text-[18px] sm:text-xs leading-6">
                <p className="mb-5  text-[18px]">
                  S-56/20, DLF Phase-III
                  <br />
                  Gurgaon, India-122002
                </p>

                <p className="mb-4  text-[18px]">
                  Email:
                  <a
                    href="mailto:info@zynna.in"
                    className="
                      ml-2
                    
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
                     text-[18px]
                    transition
                  "
                >
                  <FaPhoneAlt className="text-[10px]" />

                  <span>8800361361</span>
                </a>
              </address>
            </div>

            {/* =================================================
              Find us on
            ================================================= */}
            <div>

              <div>
                <h3 className="text-[20px] uppercase tracking-[0.08em]  mb-4">
                  Find Us On
                </h3>

                <div className="flex items-center gap-4">
                  {socials.map(({ Icon, link }, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_self"
                      rel="noopener noreferrer"
                      className="
                        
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
            {/* Map */}
            <div className="h-[320px] sm:h-[400px] rounded-[22px] overflow-hidden border border-black/[0.06] shadow-sm">
              <iframe
                title="Zynna Gurgaon Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.751809215445!2d77.10073927554767!3d28.487020175744558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1ecd4521ec9f%3A0x6c87dc1abbb530c6!2sZynna!5e0!3m2!1sen!2sin!4v1787226021780!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>
        </div>

        {/* =================================================
          COPYRIGHT
         =================================================*/}

        <div className="w-full bg-[#f8f5ef] border-t border-black/[0.08]">
          <div className="max-w-[1400px] mx-auto px-3 sm:px-5 md:px-8 lg:px-11 py-4">

            <div className="flex items-center justify-center">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#6f232a] text-center">
                © {new Date().getFullYear()} Zynna. All Rights Reserved.
              </p>
            </div>

          </div>
        </div>

      </footer>
    </>
  );
};

export default Footer;
