import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const LeadForm = () => {
  const [open, setOpen] = useState(false);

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
       setOpen(false); 
  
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

  return (
    <>
      {/* PLAYFAIR FONT */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap');

          .playfair {
            font-family: 'Playfair Display', serif;
          }
        `}
      </style>

      {/* FLOATING BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-[9999] bg-[#6f232a] text-white px-6 py-3 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 playfair"
      >
        Enquire Now
      </button>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-[2px] overflow-y-auto">

          <div className="min-h-screen flex items-center justify-center px-3 py-5 sm:px-5">

            {/* MAIN CONTAINER */}
            <div className="relative w-full max-w-[980px] bg-white rounded-[24px] overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.2)] grid grid-cols-1 lg:grid-cols-2">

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

                {/* CLOSE BUTTON */}
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-5 text-[#6f232a] text-3xl hover:rotate-90 transition-all duration-300"
                >
                  ×
                </button>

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

          </div>
        </div>
      )}
    </>
  );
};

export default LeadForm;