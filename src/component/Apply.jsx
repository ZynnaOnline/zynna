import React, { useState } from "react";
import {
  FaArrowRight,
  FaBriefcase,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUser,
} from "react-icons/fa";

const positions = [
  "Luxury Sales Consultant",
  "Interior Project Coordinator",
  "Textile Design Associate",
];

const Apply = () => {
  const [selectedPosition, setSelectedPosition] = useState(
    positions[0]
  );

  return (
    <section className="min-h-screen bg-[#faf7f5] pt-24 md:pt-32 pb-20 px-4 sm:px-6 md:px-12">

      <div className="max-w-[1250px] mx-auto">

        {/* HERO */}
        <div className="text-center mb-14 md:mb-20">

          <p className="tracking-[6px] uppercase text-[#6f232a]/60 text-xs sm:text-sm mb-5">
            Luxury Careers
          </p>

          <h1 className="text-[#6f232a] text-4xl sm:text-5xl md:text-7xl font-light leading-tight mb-6">
            Build Your Future <br className="hidden md:block" />
            With Zynna
          </h1>

          <p className="text-[#6f232a]/70 text-base sm:text-lg leading-8 max-w-3xl mx-auto">
            Join a premium interiors and lifestyle brand creating
            sophisticated experiences through luxury curtains,
            textiles, and modern home solutions.
          </p>

        </div>

        {/* MAIN CARD */}
        <div className="grid lg:grid-cols-[380px_1fr] bg-white rounded-[35px] md:rounded-[45px] overflow-hidden shadow-[0_10px_60px_rgba(0,0,0,0.05)] border border-[#6f232a]/10">

          {/* LEFT SIDE */}
          <div className="bg-[#6f232a] text-white p-8 md:p-12 relative overflow-hidden">

            <div className="absolute top-0 right-0 w-56 h-56 bg-white/5 rounded-full blur-3xl"></div>

            <div className="relative z-10">

              <p className="tracking-[5px] uppercase text-sm text-white/60 mb-5">
                Career Details
              </p>

              <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8">
                Apply <br />
                Now
              </h2>

              <div className="space-y-5">

                <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-5 border border-white/10">

                  <div className="flex items-center gap-4 mb-3">

                    <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                      <FaBriefcase />
                    </div>

                    <div>
                      <p className="text-sm text-white/60">
                        Position
                      </p>

                      <h4 className="text-lg">
                        {selectedPosition}
                      </h4>
                    </div>

                  </div>

                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-5 border border-white/10">

                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                      <FaMapMarkerAlt />
                    </div>

                    <div>
                      <p className="text-sm text-white/60">
                        Location
                      </p>

                      <h4 className="text-lg">
                        Gurgaon / Delhi NCR
                      </h4>
                    </div>

                  </div>

                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-5 border border-white/10">

                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                      <FaEnvelope />
                    </div>

                    <div>
                      <p className="text-sm text-white/60">
                        Department
                      </p>

                      <h4 className="text-lg">
                        Luxury Interiors
                      </h4>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="p-5 sm:p-8 md:p-14">

            <div className="mb-10">

              <p className="tracking-[4px] uppercase text-[#6f232a]/60 text-xs sm:text-sm mb-3">
                Application Form
              </p>

              <h2 className="text-[#6f232a] text-3xl sm:text-4xl md:text-5xl font-light mb-4">
                Candidate Information
              </h2>

              <p className="text-[#6f232a]/60 leading-7 max-w-2xl">
                Please complete the form below with accurate details.
                Our recruitment team will review your application.
              </p>

            </div>

            <form className="space-y-7">

              {/* POSITION */}
              <div>

                <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                  Position Applying For
                </label>

                <select
                  value={selectedPosition}
                  onChange={(e) =>
                    setSelectedPosition(e.target.value)
                  }
                  className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl px-6 text-[#6f232a] outline-none focus:border-[#6f232a]"
                >

                  {positions.map((position, index) => (
                    <option key={index} value={position}>
                      {position}
                    </option>
                  ))}

                </select>

              </div>

              {/* NAME + PHONE */}
              <div className="grid md:grid-cols-2 gap-6">

                <div className="relative">

                  <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                    Full Name
                  </label>

                  <FaUser className="absolute top-[58px] left-5 text-[#6f232a]/40" />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl pl-14 pr-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                  />

                </div>

                <div className="relative">

                  <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                    Phone Number
                  </label>

                  <FaPhoneAlt className="absolute top-[58px] left-5 text-[#6f232a]/40" />

                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl pl-14 pr-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                  />

                </div>

              </div>

              {/* EMAIL + EXPERIENCE */}
              <div className="grid md:grid-cols-2 gap-6">

                <div className="relative">

                  <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                    Email Address
                  </label>

                  <FaEnvelope className="absolute top-[58px] left-5 text-[#6f232a]/40" />

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl pl-14 pr-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                  />

                </div>

                <div>

                  <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                    Experience
                  </label>

                  <input
                    type="text"
                    placeholder="Example : 2+ Years"
                    className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl px-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                  />

                </div>

              </div>

              {/* CITY + COMPANY */}
              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                    Current City
                  </label>

                  <input
                    type="text"
                    placeholder="Your current city"
                    className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl px-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                  />

                </div>

                <div>

                  <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                    Current Company
                  </label>

                  <input
                    type="text"
                    placeholder="Current workplace"
                    className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl px-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                  />

                </div>

              </div>

              {/* PORTFOLIO */}
              <div>

                <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                  Portfolio / LinkedIn URL
                </label>

                <input
                  type="text"
                  placeholder="Paste your portfolio or LinkedIn profile link"
                  className="w-full h-16 bg-[#faf7f5] border border-[#6f232a]/10 rounded-2xl px-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                />

              </div>

              {/* RESUME */}
              <div>

                <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                  Upload Resume
                </label>

                <div className="border-2 border-dashed border-[#6f232a]/15 bg-[#faf7f5] rounded-[24px] p-8 md:p-10 text-center hover:border-[#6f232a]/30 transition">

                  <input
                    type="file"
                    className="w-full text-[#6f232a]/60"
                  />

                  <p className="mt-4 text-[#6f232a]/45 text-sm">
                    PDF or DOC formats only
                  </p>

                </div>

              </div>

              {/* MESSAGE */}
              <div>

                <label className="block text-[#6f232a] text-sm uppercase tracking-[3px] mb-3 font-medium">
                  Cover Letter
                </label>

                <textarea
                  rows="6"
                  placeholder="Tell us about your experience, skills, and why you would like to join Zynna..."
                  className="w-full bg-[#faf7f5] border border-[#6f232a]/10 rounded-[24px] p-5 text-[#6f232a] placeholder:text-[#6f232a]/35 outline-none focus:border-[#6f232a]"
                ></textarea>

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="bg-[#6f232a] hover:bg-[#5b1c22] transition-all duration-300 text-white px-10 py-5 rounded-full inline-flex items-center gap-4 text-base md:text-lg shadow-lg hover:shadow-xl"
              >
                Submit Application
                <FaArrowRight />
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Apply;