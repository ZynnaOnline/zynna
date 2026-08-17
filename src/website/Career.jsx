import React from "react";
import {
  FaArrowRight,
  FaUsers,
  FaGem,
  FaLaptopHouse,
  FaGlobeAsia,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const openings = [
  {
    title: "Luxury Sales Consultant",
    type: "Full Time",
    location: "Gurgaon",
  },
  {
    title: "Interior Project Coordinator",
    type: "Full Time",
    location: "Delhi NCR",
  },
  {
    title: "Textile Design Associate",
    type: "Full Time",
    location: "Gurgaon",
  },
];

const offerings = [
  "Curtains",
  "Textiles",
  "Projects",
  "Home",
  "Affiliate",
];

const benefits = [
  {
    icon: <FaGem />,
    title: "Luxury Brand Exposure",
    desc: "Work with premium interior and lifestyle experiences.",
  },
  {
    icon: <FaUsers />,
    title: "Creative Team Culture",
    desc: "Collaborate with passionate designers and innovators.",
  },
  {
    icon: <FaLaptopHouse />,
    title: "Growth Opportunities",
    desc: "Build your career with evolving leadership opportunities.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Modern Workspace",
    desc: "Experience a refined and inspiring work environment.",
  },
];

const Career = () => {
  return (
    <main className="bg-[#faf9f5] text-[#4b4b4b] overflow-hidden">

      {/* HERO */}
      <section className="bg-[#f5f3ed] border-b border-[#d1d0ca]">

        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-28 lg:py-32">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* LEFT */}
            <div>

              <p className="tracking-[0.28em] uppercase text-[11px] md:text-xs mb-7 text-[#777]">
                Careers At Zynna
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[0.98] font-normal text-[#454545] mb-9">
                Build Elegant
                <br />
                Spaces With Us.
              </h1>

              <div className="w-16 h-px bg-[#777] mb-8"></div>

              <p className="text-[15px] md:text-base leading-8 text-[#626262] max-w-xl">
                At Zynna, we create refined curtain, textile, and interior
                experiences for modern living. Join a team driven by
                creativity, craftsmanship, and luxury innovation.
              </p>

              <a
                href="#openings"
                className="inline-flex items-center gap-4 mt-10 border border-[#555] text-[#454545] px-7 py-4 text-xs uppercase tracking-[0.15em] hover:bg-[#454545] hover:text-white transition-all duration-300"
              >
                Explore Openings
                <FaArrowRight className="text-xs" />
              </a>

            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
                alt="Luxury Interior"
                className="w-full h-[480px] sm:h-[560px] md:h-[620px] lg:h-[680px] object-cover"
              />

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-auto bg-[#faf9f5]/95 backdrop-blur-sm p-6 md:p-7 max-w-xs border border-[#d1d0ca]">

                <h3 className="font-serif text-2xl mb-3 text-[#454545]">
                  Design. Craft. Inspire.
                </h3>

                <p className="text-sm text-[#626262] leading-7">
                  Become part of a luxury lifestyle brand shaping modern
                  spaces.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 md:py-28 bg-[#faf9f5] border-b border-[#d1d0ca]">

        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16">

          <div className="text-center mb-16 md:mb-20">

            <p className="tracking-[0.28em] uppercase text-[#777] text-[11px] md:text-xs mb-6">
              Why Join Us
            </p>

            <h2 className="font-serif text-4xl md:text-6xl font-normal text-[#454545]">
              What We Offer
            </h2>

            <div className="w-16 h-px bg-[#777] mx-auto mt-7"></div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#c9c8c2]">

            {benefits.map((item, index) => (
              <div
                key={index}
                className="bg-[#faf9f5] border-r border-b border-[#c9c8c2] p-8 md:p-10 min-h-[290px] group hover:bg-[#f1efe8] transition-colors duration-400"
              >

                <div className="flex items-center justify-between mb-10">

                  <span className="text-[10px] tracking-[0.18em] text-[#777]">
                    0{index + 1}
                  </span>

                  <div className="text-xl text-[#555]">
                    {item.icon}
                  </div>

                </div>

                <h3 className="font-serif text-2xl text-[#454545] mb-5">
                  {item.title}
                </h3>

                <p className="leading-7 text-sm md:text-[15px] text-[#666]">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>
            {/* OPENINGS */}
      <section
        id="openings"
        className="py-20 md:py-28 bg-[#f5f3ed] border-b border-[#d1d0ca]"
      >

        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 md:px-16">

          <div className="mb-16 md:mb-20 text-center">

            <p className="tracking-[0.28em] uppercase text-[#777] text-[11px] md:text-xs mb-6">
              Current Openings
            </p>

            <h2 className="font-serif text-4xl md:text-6xl font-normal text-[#454545]">
              Join Our Team
            </h2>

            <div className="w-16 h-px bg-[#777] mx-auto mt-7"></div>

          </div>

          <div className="border-t border-l border-[#c9c8c2]">

            {openings.map((job, index) => (
              <div
                key={index}
                className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-7 sm:p-9 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8 hover:bg-[#efede6] transition-colors duration-400"
              >

                <div className="flex gap-6 md:gap-10">

                  <span className="text-[10px] tracking-[0.18em] text-[#777] pt-2">
                    0{index + 1}
                  </span>

                  <div>

                    <h3 className="font-serif text-2xl md:text-3xl text-[#454545] mb-4">
                      {job.title}
                    </h3>

                    <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.12em] text-[#777]">

                      <span>{job.type}</span>

                      <span>•</span>

                      <span>{job.location}</span>

                    </div>

                  </div>

                </div>

                <a
                  href="/apply"
                  className="inline-flex items-center justify-center gap-3 border border-[#555] text-[#454545] px-7 py-4 text-xs uppercase tracking-[0.15em] hover:bg-[#454545] hover:text-white transition-all duration-300 w-fit"
                >
                  Apply Now
                  <FaArrowRight className="text-xs" />
                </a>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Career Closing */}
      <section className="bg-[#faf9f5] py-20 md:py-32">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[0.28em] text-[11px] md:text-xs text-[#777] mb-7">
            Careers At Zynna
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#454545] font-normal leading-tight">
            Create. Collaborate.
            <br />
            Grow With Us.
          </h2>

          <div className="w-16 h-px bg-[#777] mx-auto mt-9"></div>

        </div>

      </section>

    </main>
  );
};

export default Career;