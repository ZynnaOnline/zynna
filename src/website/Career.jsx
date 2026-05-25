import React from "react";
import {
  FaArrowRight,
  FaUsers,
  FaGem,
  FaLaptopHouse,
  FaGlobeAsia,
} from "react-icons/fa";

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
    <>
      <section className="bg-white text-[#1a1a1a] overflow-hidden">

        {/* HERO */}
        <section className="bg-[#6f232a] text-white">
          <div className="max-w-[1400px] mx-auto px-6 md:px-16 pt-40 pb-24">

            <div className="grid md:grid-cols-2 gap-20 items-center">

              {/* LEFT */}
              <div>

                <p className="tracking-[10px] uppercase text-sm mb-6 text-white/70">
                  Careers At Zynna
                </p>

                <h1 className="text-5xl md:text-7xl leading-tight font-light mb-8">
                  Build Elegant
                  <br />
                  Spaces With Us.
                </h1>

                <div className="w-24 h-[1px] bg-white/40 mb-8"></div>

                <p className="text-lg leading-9 text-white/80 max-w-xl">
                  At Zynna, we create refined curtain, textile, and interior
                  experiences for modern living. Join a team driven by
                  creativity, craftsmanship, and luxury innovation.
                </p>

                <a
                  href="#openings"
                  className="inline-flex items-center gap-4 mt-10 bg-white text-[#6f232a] px-8 py-4 rounded-full hover:opacity-90 transition"
                >
                  Explore Openings
                  <FaArrowRight />
                </a>

              </div>

              {/* RIGHT IMAGE */}
              <div className="relative">

                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
                  alt="Luxury Interior"
                  className="w-full h-[650px] object-cover rounded-[40px]"
                />

                <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl max-w-xs">
                  <h3 className="text-2xl mb-3 text-black">
                    Design. Craft. Inspire.
                  </h3>

                  <p className="text-neutral-600 leading-7">
                    Become part of a luxury lifestyle brand shaping modern
                    spaces.
                  </p>
                </div>

              </div>

            </div>

          </div>
        </section>



        {/* What We Offer */}
        <section className="py-24 bg-[#f8f6f4]">

          <div className="max-w-[1400px] mx-auto px-6 md:px-16">

            <div className="text-center mb-20">

              <p className="tracking-[8px] uppercase text-[#6f232a] text-sm mb-5">
                Why Join Us
              </p>

              <h2 className="text-4xl md:text-6xl font-light">
                What We Offer
              </h2>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[30px] p-10 hover:bg-[#6f232a] hover:text-white transition duration-500 group"
                >

                  <div className="text-4xl text-[#6f232a] group-hover:text-white mb-8">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl mb-4">
                    {item.title}
                  </h3>

                  <p className="leading-8 text-neutral-600 group-hover:text-white/80">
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
          className="py-24 bg-white"
        >

          <div className="max-w-[1200px] mx-auto px-6 md:px-16">

            <div className="mb-20 text-center">

              <p className="tracking-[8px] uppercase text-[#6f232a] text-sm mb-5">
                Current Openings
              </p>

              <h2 className="text-4xl md:text-6xl font-light">
                Join Our Team
              </h2>

            </div>

            <div className="space-y-8">

              {openings.map((job, index) => (
                <div
                  key={index}
                  className="border border-[#6f232a]/10 rounded-[30px] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8 hover:bg-[#6f232a] hover:text-white transition duration-500 group"
                >

                  <div>

                    <h3 className="text-3xl mb-4">
                      {job.title}
                    </h3>

                    <div className="flex gap-4 text-neutral-500 group-hover:text-white/70">
                      <span>{job.type}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                    </div>

                  </div>

                  <a
                    href="/contact"
                    className="bg-[#6f232a] text-white px-8 py-4 rounded-full hover:bg-white hover:text-[#6f232a] transition w-fit"
                  >
                    Apply Now
                  </a>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="py-24 bg-[#6f232a] text-white">

          <div className="max-w-[1000px] mx-auto px-6 text-center">

            <p className="tracking-[8px] uppercase text-sm mb-6 text-white/70">
              Start Your Journey
            </p>

            <h2 className="text-4xl md:text-6xl leading-tight font-light mb-8">
              Let’s Build The Future
              <br />
              Of Luxury Interiors Together.
            </h2>

            <p className="text-lg leading-9 text-white/80 max-w-3xl mx-auto mb-12">
              Send your resume and portfolio to join a growing luxury brand
              focused on elegant living experiences.
            </p>

            <a
              href="mailto:careers@zynna.in"
              className="inline-flex items-center gap-4 bg-white text-[#6f232a] px-10 py-5 rounded-full text-lg hover:opacity-90 transition"
            >
              careers@zynna.in
              <FaArrowRight />
            </a>

          </div>

        </section>

      </section>
    </>
  );
};

export default Career;