import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { API } from "../../api";

const Form = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("sending");

    try {
      console.log("Sending form data:", formData);

      const response = await axios.post(
  API.contact,
  formData
);

      console.log("Backend response:", response.data);

      setStatus("success");

      await Swal.fire({
        icon: "success",
        title: "Thank You",
        text: "Your enquiry has been received. Our team will contact you shortly.",
        confirmButtonColor: "#832a32",
      });

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        message: "",
      });

    } catch (error) {
      console.error("Enquiry error:", error);

      setStatus("error");

      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text:
          error.response?.data?.message ||
          "We couldn't submit your enquiry. Please try again.",
        confirmButtonColor: "#832a32",
      });
    }
  };

  return (
    <div className="w-full bg-white text-[#1a1a1a]">
      <section className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 py-16 md:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 pt-8 md:pt-12">

          {/* =====================================================
              LEFT CONTENT
          ===================================================== */}

          <div className="lg:col-span-4">

            <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#832a32] mb-5">
              Enquiry Form
            </p>

            <h3 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[50px] font-light leading-[1.08] tracking-[-0.02em] text-[#1a1a1a]">
              Tell Us About
              <br className="hidden sm:block" />
              Your Requirement
            </h3>

            <p className="mt-6 max-w-[360px] text-[14px] sm:text-[15px] leading-7 text-[#7f7466] font-light">
              Share a few details about your requirement and our team will
              get in touch with you shortly.
            </p>

            {/* SMALL ACCENT */}

            <div className="mt-8 flex items-center gap-3">
              <span className="block w-10 h-[1px] bg-[#832a32]" />

              <span className="text-[10px] tracking-[0.18em] uppercase text-[#7f7466]">
                Conscient Elevate
              </span>
            </div>

          </div>

          {/* =====================================================
              FORM
          ===================================================== */}

          <div className="lg:col-span-8">

            <form
              onSubmit={handleSubmit}
              className="border-t border-[#e7e1d8]"
            >

              {/* =================================================
                  FULL NAME
              ================================================= */}

              <div className="py-7 md:py-8 border-b border-[#e7e1d8]">

                <label
                  htmlFor="fullName"
                  className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3"
                >
                  Full Name <span className="text-[#832a32]">*</span>
                </label>

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="
                    w-full
                    bg-transparent
                    border-0
                    outline-none
                    px-0
                    py-2
                    text-[16px]
                    sm:text-[17px]
                    font-light
                    text-[#1a1a1a]
                    placeholder:text-[#a49b91]
                    focus:ring-0
                  "
                />

              </div>

              {/* =================================================
                  EMAIL
              ================================================= */}

              <div className="py-7 md:py-8 border-b border-[#e7e1d8]">

                <label
                  htmlFor="email"
                  className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3"
                >
                  Email Address <span className="text-[#832a32]">*</span>
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="Enter your email address"
                  className="
                    w-full
                    bg-transparent
                    border-0
                    outline-none
                    px-0
                    py-2
                    text-[16px]
                    sm:text-[17px]
                    font-light
                    text-[#1a1a1a]
                    placeholder:text-[#a49b91]
                    focus:ring-0
                  "
                />

              </div>

              {/* =================================================
                  PHONE
              ================================================= */}

              <div className="py-7 md:py-8 border-b border-[#e7e1d8]">

                <label
                  htmlFor="phone"
                  className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3"
                >
                  Phone Number <span className="text-[#832a32]">*</span>
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  className="
                    w-full
                    bg-transparent
                    border-0
                    outline-none
                    px-0
                    py-2
                    text-[16px]
                    sm:text-[17px]
                    font-light
                    text-[#1a1a1a]
                    placeholder:text-[#a49b91]
                    focus:ring-0
                  "
                />

              </div>

              {/* =================================================
                  PROJECT REQUIREMENT
              ================================================= */}

              <div className="py-7 md:py-8 border-b border-[#e7e1d8]">

                <label
                  htmlFor="message"
                  className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3"
                >
                  Project Requirement
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your space or project..."
                  className="
                    w-full
                    bg-transparent
                    border-0
                    outline-none
                    px-0
                    py-2
                    h-32
                    resize-none
                    text-[16px]
                    sm:text-[17px]
                    font-light
                    leading-8
                    text-[#1a1a1a]
                    placeholder:text-[#a49b91]
                    focus:ring-0
                  "
                />

              </div>

              {/* =================================================
                  SUBMIT AREA
              ================================================= */}

              <div className="pt-8 md:pt-10 flex flex-col sm:flex-row sm:items-center gap-5">

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="
                    inline-flex
                    items-center
                    justify-center
                    bg-[#832a32]
                    hover:bg-[#6f2229]
                    disabled:bg-[#a98287]
                    disabled:cursor-not-allowed
                    text-white
                    px-8
                    sm:px-10
                    py-4
                    rounded-full
                    text-[10px]
                    sm:text-[11px]
                    tracking-[0.18em]
                    uppercase
                    transition-all
                    duration-300
                    shadow-sm
                  "
                >
                  {status === "sending"
                    ? "Sending..."
                    : "Submit Enquiry"}
                </button>

                {/* SUCCESS MESSAGE */}

                {status === "success" && (
                  <p className="text-[12px] tracking-wide text-[#5f6652]">
                    Thank you. Your enquiry has been received.
                  </p>
                )}

                {/* ERROR MESSAGE */}

                {status === "error" && (
                  <p className="text-[12px] tracking-wide text-[#832a32]">
                    Something went wrong. Please try again.
                  </p>
                )}

              </div>

            </form>

          </div>

        </div>

      </section>
    </div>
  );
};

export default Form;