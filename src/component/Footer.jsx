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


const Footer = () => {


  const socials = [
    { Icon: FaInstagram, link: "https://www.instagram.com/zynnaofficial" },
    { Icon: FaFacebookF, link: "https://www.facebook.com/zynnashowroom" },
    { Icon: FaWhatsapp, link: "https://wa.me/918800361361" },
    { Icon: FaXTwitter, link: "https://x.com/zynnashowroom" },
    { Icon: FaPinterest, link: "https://in.pinterest.com/zynnashowroom" },
    { Icon: FaLinkedinIn, link: "https://www.linkedin.com/company/zynna" },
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
      const res = await axios.post(
        "http://localhost:5000/u1/contact",
        data
      );

      Swal.fire({
        icon: "success",
        title: "Success",
        text: res.data.message || "Enquiry submitted successfully!",
      });

      form.reset();
   
    } 
    
    catch (error) {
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

      {/* MAIN CONTAINER */}
      <div className="relative w-full  bg-white  grid grid-cols-1 lg:grid-cols-2 pt-10 pb-10">

        {/* LEFT SIDE */}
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

        {/* RIGHT SIDE */}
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
                className="w-full border-b border-[#d7d7d7] bg-transparent px-0 py-4 text-[#111111] placeholder:text-[#111111]/35 outline-none focus:border-[#6f232a] invalid:border-red-600 transition-all"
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
                className="w-full border-b border-[#d7d7d7] bg-transparent px-0 py-4 text-[#111111] placeholder:text-[#111111]/35 outline-none focus:border-[#6f232a] invalid:border-red-600 transition-all"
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
                className="w-full border-b border-[#d7d7d7] bg-transparent px-0 py-4 text-[#111111] placeholder:text-[#111111]/35 outline-none focus:border-[#6f232a] invalid:border-red-600 transition-all"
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
                className="w-full border-b border-[#d7d7d7] bg-transparent px-0 py-4 h-28 resize-none text-[#111111] placeholder:text-[#111111]/35 outline-none focus:border-[#6f232a] transition-all"
              />
            </div>

            {/* BUTTON */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#6f232a] text-white px-10 py-4 rounded-full text-sm tracking-[0.18em] uppercase hover:opacity-90 transition-all duration-300"
              >
                Submit Enquiry
              </button>
            </div>

          </form>

        </div>
      </div>


      {/* FOOTER */}
      <footer className="w-full bg-[#6f232a] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-10">


          {/* LINKS */}
          <nav className="space-y-1 text-xl">



            {/* ZYNNA */}
            <div className="border-b border-white/10 pb-4">
              <a
                href="/"
                className="block hover:text-neutral-300"
              >
                Zynna
              </a>
            </div>


            {/* About Us */}
            <div className="border-b border-white/10 pb-4">

              <button
                onClick={() => setFooterAboutOpen(!footerAboutOpen)}
                className="w-full flex items-center justify-between"
              >
                <span>About Us</span>

                <FaChevronDown
                  className={`transition-transform duration-300 ${footerAboutOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${footerAboutOpen ? "max-h-60 mt-4" : "max-h-0"
                  }`}
              >
                <div className="pl-4 space-y-3 text-base text-neutral-300">

                  <a href="/about/vision" className="block hover:text-white">
                    Our Vision
                  </a>

                  <a href="/about/journey" className="block hover:text-white">
                    Our Journey
                  </a>

                  <a href="/about/leadership" className="block hover:text-white">
                    Our Leadership
                  </a>

                </div>
              </div>

            </div>

            {/* ZYNNA OFFERINGS */}
            <div className="border-b border-white/10 pb-4">

              <button
                onClick={() => setFooterOfferingOpen(!footerOfferingOpen)}
                className="w-full flex items-center justify-between"
              >
                <span>Zynna Offerings</span>

                <FaChevronDown
                  className={`transition-transform duration-300 ${footerOfferingOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${footerOfferingOpen ? "max-h-60 mt-4" : "max-h-0"
                  }`}
              >
                <div className="pl-4 space-y-3 text-base text-neutral-300">

                  <a href="/curtains" className="block hover:text-white">
                    Curtains
                  </a>

                  <a href="/textiles" className="block hover:text-white">
                    Textiles
                  </a>

                  <a href="/projects" className="block hover:text-white">
                    Projects
                  </a>

                  <a href="/home" className="block hover:text-white">
                    Home
                  </a>

                  <a href="/affiliate" className="block hover:text-white">
                    Affiliate
                  </a>

                </div>
              </div>

            </div>

            {/* RSD */}
            <div className="border-b border-white/10 pb-4">
              <a
                href="/rsd"
                className="block hover:text-neutral-300"
              >
                RSD
              </a>
            </div>

            {/* MEDIA */}
            <div className="border-b border-white/10 pb-4">
              <a
                href="/media"
                className="block hover:text-neutral-300"
              >
                Media
              </a>
            </div>

            {/* CAREER */}
            <div>
              <a
                href="/career"
                className="block hover:text-neutral-300"
              >
                Career
              </a>
            </div>

          </nav>



          {/* ADDRESS */}
          <address className="not-italic text-lg">
            <p className="mb-5 leading-8">
              S-56/20, DLF Phase-III
              <br />
              Gurgaon, India-122002
            </p>

            <p>
              Email:
              <a
                href="mailto:info@zynna.in"
                className="ml-2 hover:text-neutral-300"
              >
                info@zynna.in
              </a>
            </p>

            <a
              href="tel:+918800361361"
              className="flex items-center gap-3 mt-4"
            >
              <FaPhoneAlt />
              <span>8800361361</span>
            </a>
          </address>

          {/* MAP */}
          <div className="w-full h-[260px] md:h-[320px] overflow-hidden rounded-2xl">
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

        {/* BOTTOM */}
        <div className="border-t border-white/20 bg-white">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

            <p className="text-black">Zynna.in © 2026</p>

            <div className="flex gap-6 text-2xl">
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
                  <a key={i} href={link}>
                    <Icon
                      className="hover:scale-110 transition"
                      style={{ color: colors[i] }}
                    />
                  </a>
                );
              })}
            </div>

          </div>
        </div>

      </footer>
    </>
  );
};

export default Footer;