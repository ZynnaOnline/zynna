import React, { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaPhoneAlt,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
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
        text:
          error.response?.data?.message ||
          error.message ||
          "Server error",
      });
    }
  };

  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [footerAboutOpen, setFooterAboutOpen] = useState(true);
  const [footerOfferingOpen, setFooterOfferingOpen] = useState(true);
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
        <div
          className="
            max-w-[1800px]
            mx-auto

            px-4
            sm:px-10

            lg:px-12
            xl:px-16
            2xl:px-20

            py-10
            sm:py-14
            lg:py-16
            
          "
        >
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-5

              gap-x-10
              lg:gap-x-8
              xl:gap-x-12
              2xl:gap-x-16

              gap-y-9
              sm:gap-y-12
              mb-10
            "
          >

            {/* =================================================
                ZYNNA / ABOUT US
            ================================================= */}
            <div className="min-w-0">

              <h3
                className="
                  text-[16px]
                  sm:text-[18px]
                  lg:text-[20px]
                  uppercase
                  tracking-[0.08em]

                  mb-5
                  sm:mb-7
                "
              >
                About Us
              </h3>

              <div
                className="
                  space-y-3
                  sm:space-y-4
                  text-[15px]
                  sm:text-[18px]
                  lg:text-[18px]
                "
              >

                {/* ZYNNA */}
                <a
                  href="/"
                  className="
                    block
                    transition
                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]
                  "
                >
                  Zynna
                </a>

                {/* ABOUT US */}
                <div>

                  <div
                    className={`
                      overflow-hidden
                      transition-all
                      duration-500
                      max-h-60
                      lg:max-h-none
                      lg:mt-4

                      ${
                        footerAboutOpen
                          ? "mt-3"
                          : "max-h-0 lg:max-h-none lg:mt-4"
                      }
                    `}
                  >

                    <div
                      className="
                        pl-0
                        lg:pl-0
                        space-y-2
                        sm:space-y-3
                        text-[14px]
                        sm:text-[18px]
                        lg:text-[18px]
                      "
                    >

                      <a
                        href="/about/vision"
                        className="block transition"
                      >
                        Our Vision
                      </a>

                      <a
                        href="/about/journey"
                        className="block transition"
                      >
                        Our Journey
                      </a>

                      <a
                        href="/about/leadership"
                        className="block transition"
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
            <div className="min-w-0">

              <h3
                className="
                  text-[16px]
                  sm:text-[18px]
                  lg:text-[20px]
                  uppercase
                  tracking-[0.08em]

                  mb-5
                  sm:mb-7
                "
              >
                Zynna Offerings
              </h3>

              <div
                className="
                  space-y-3
                  sm:space-y-4
                  text-[15px]
                  sm:text-[18px]
                  lg:text-[18px]
                "
              >

                {/* OFFERINGS */}
                <div
                  className={`
                    overflow-hidden
                    transition-all
                    duration-500
                    max-h-96
                    lg:max-h-none

                    ${
                      footerOfferingOpen
                        ? "mt-3"
                        : "max-h-0 lg:max-h-none lg:mt-0"
                    }
                  `}
                >

                  <div className="space-y-3 sm:space-y-4">

                    <a
                      href="/curtains"
                      className="
                        block
                        transition
                        text-[15px]
                        sm:text-[18px]
                        lg:text-[18px]
                      "
                    >
                      Curtains
                    </a>

                    <a
                      href="/textiles"
                      className="
                        block
                        transition
                        text-[15px]
                        sm:text-[18px]
                        lg:text-[18px]
                      "
                    >
                      Textiles
                    </a>

                    <a
                      href="/portfolio"
                      className="
                        block
                        transition
                        text-[15px]
                        sm:text-[18px]
                        lg:text-[18px]
                      "
                    >
                      Portfolio
                    </a>

                    <a
                      href="/home"
                      className="
                        block
                        transition
                        text-[15px]
                        sm:text-[18px]
                        lg:text-[18px]
                      "
                    >
                      Home
                    </a>

                  </div>

                </div>

              </div>
            </div>


            {/* =================================================
                MORE 
            ================================================= */}
            <div className="min-w-0">

              <h3
                className="
                  text-[16px]
                  sm:text-[18px]
                  lg:text-[20px]
                  uppercase
                  tracking-[0.08em]

                  mb-5
                  sm:mb-7
                "
              >
                More
              </h3>

              <div
                className="
                  space-y-4
                  sm:space-y-5
                  text-[15px]
                  sm:text-[18px]
                  lg:text-[18px]
                "
              >

                {/* Bespokes */}
                <a
                  href="/bespokes"
                  className="
                    block
                    transition
                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]
                  "
                >
                  Bespokes
                </a>


                {/* Commercial */}
                <a
                  href="/commercial"
                  className="
                    block
                    transition
                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]
                  "
                >
                  Commercial
                </a>


                {/* Consultancy */}
                <div
                  className="
                  
                  "
                >

                  {/* Consultancy + Arrow */}
                  <button
                    type="button"
                    onClick={() =>
                      setConsultancyOpen(!consultancyOpen)
                    }
                    className="
                      w-full
                      flex
                      items-center
                      justify-between
                      text-left
                      transition
                      text-[15px]
                      sm:text-[18px]
                      lg:text-[18px]

                      gap-4
                    "
                  >

                    <span>Consultancy</span>

                    <span
                      className={`
                        text-[4px]
                        shrink-0
                        transition-transform
                        duration-300

                        ${
                          consultancyOpen
                            ? "rotate-180"
                            : ""
                        }
                      `}
                    >
                      ▼
                    </span>

                  </button>


                  {/* Sub Menu */}
                  {consultancyOpen && (
                    <div
                      className="
                        ml-4
                        sm:ml-5

                        mt-3
                        sm:mt-4

                        space-y-2
                        sm:space-y-3
                      "
                    >

                      <a
                        href="/consultancy/rsm"
                        onClick={() => setOpen(false)}
                        className="
                          block
                          text-[14px]
                          sm:text-[16px]
                          text-white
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
                          text-[14px]
                          sm:text-[16px]
                          text-white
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
                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]
                  "
                >
                  Blogs
                </a>

              </div>
            </div>


            {/* =================================================
                ADDRESS / CONTACT
            ================================================= */}
            <div className="min-w-0">

              <h3
                className="
                  text-[16px]
                  sm:text-[18px]
                  lg:text-[20px]
                  uppercase
                  tracking-[0.08em]

                  mb-5
                  sm:mb-7
                "
              >
                Contact Us
              </h3>

              <address
                className="
                  not-italic
                  text-[15px]
                  sm:text-[18px]
                  lg:text-[18px]
                  leading-6
                "
              >

                <p
                  className="
                    mb-4
                    sm:mb-5
                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]
                  "
                >
                  S-56/20, DLF Phase-III
                  <br />
                  Gurgaon, India-122002
                </p>


                <p
                  className="
                    mb-4
                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]
                    break-words
                  "
                >
                  Email:

                  <a
                    href="mailto:info@zynna.in"
                    className="
                      ml-1
                      sm:ml-2
                      transition
                      break-all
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

                    text-[15px]
                    sm:text-[18px]
                    lg:text-[18px]

                    transition
                  "
                >

                  <FaPhoneAlt
                    className="
                      text-[9px]
                      sm:text-[10px]
                      shrink-0
                    "
                  />

                  <span>8800361361</span>

                </a>

              </address>

            </div>


            {/* =================================================
                FIND US ON
            ================================================= */}
            <div className="min-w-0">

              <div>

                <h3
                  className="
                    text-[16px]
                    sm:text-[18px]
                    lg:text-[20px]
                    uppercase
                    tracking-[0.08em]

                    mb-4
                  "
                >
                  Find Us On
                </h3>


                <div
                  className="
                    flex
                    items-center

                    gap-4
                    sm:gap-4
                  "
                >

                  {socials.map(({ Icon, link }, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_self"
                      rel="noopener noreferrer"
                      className="
                        hover:scale-110
                        transition
                        shrink-0
                      "
                    >
                      <Icon
                        className="
                          text-[15px]
                          sm:text-base
                        "
                      />
                    </a>
                  ))}

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              GOOGLE MAP
          ================================================= */}
          <div
            className="
              w-full
              h-[300px]
            "
          >
            <iframe
              src="https://www.google.com/maps?q=Zynna%20Gurgaon&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="eager"
              title="Zynna Gurgaon Location"
            />
          </div>

        </div>


        {/* =================================================
            COPYRIGHT
        ================================================= */}
        <div
          className="
            w-full
            bg-[#f8f5ef]
            border-t
            border-black/[0.08]
          "
        >

          <div
            className="
              max-w-[1400px]
              mx-auto

              px-4
              sm:px-5
              md:px-8
              lg:px-11

              py-4
              sm:py-5
            "
          >

            <div className="flex items-center justify-center">

              <p
                className="
                  font-serif
                  text-[10px]
                  sm:text-[12px]

                  tracking-[0.10em]
                  sm:tracking-[0.12em]

                  text-[#6f232a]
                  text-center
                  leading-5
                "
              >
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