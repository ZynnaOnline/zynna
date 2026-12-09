import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitEnquiry } from "../../api";

const Form = ({ onDone, compact = false }) => {
  const navigate = useNavigate();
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
      await submitEnquiry(formData);
      setStatus("success");
      setFormData({ fullName: "", email: "", phone: "", message: "" });
      onDone?.();
      navigate("/thank-you");
    } catch (error) {
      console.error("Enquiry error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="w-full bg-white text-[#1a1a1a]">
      <section className={`max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 ${compact ? "py-10 md:py-14" : "py-16 md:py-24"}`}>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 pt-8 md:pt-12">

          {/* =====================================================
              LEFT CONTENT
          ===================================================== */}

          <div className="lg:col-span-4">

            <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#832a32] mb-5">
              Studio visits by appointment
            </p>

            <h3 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[50px] font-light leading-[1.08] tracking-[-0.02em] text-[#1a1a1a]">
              Tell us about
              <br className="hidden sm:block" /> your room.
            </h3>

            <p className="mt-6 max-w-[360px] text-[14px] sm:text-[15px] leading-7 text-[#7f7466] font-light">
              Leave your number and a line about the space. We’ll call within one working day
              to fix a time at our DLF Phase III studio, or to come and measure.
            </p>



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
                  className="block uppercase tracking-[0.18em] text-[11px] sm:text-[12px] text-[#6f6257] mb-3"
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
                    placeholder:text-[#8f857a]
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
                  className="block uppercase tracking-[0.18em] text-[11px] sm:text-[12px] text-[#6f6257] mb-3"
                >
                  Email <span className="normal-case tracking-normal">(optional)</span>
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  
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
                    placeholder:text-[#8f857a]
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
                  className="block uppercase tracking-[0.18em] text-[11px] sm:text-[12px] text-[#6f6257] mb-3"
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
                  inputMode="tel"
                  minLength={10}
                  title="A 10-digit mobile number"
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
                    placeholder:text-[#8f857a]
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
                  className="block uppercase tracking-[0.18em] text-[11px] sm:text-[12px] text-[#6f6257] mb-3"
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
                    placeholder:text-[#8f857a]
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
                    : "Send enquiry"}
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
                    That didn’t go through. Check your connection and send it again, or call +91 88003 61361.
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