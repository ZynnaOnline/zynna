import React from "react";
import {
  ArrowUpRight,
  Building2,
  Hotel,
  GraduationCap,
  BriefcaseBusiness,
  Hospital,
  Layers3,
  Ruler,
  Check,
} from "lucide-react";

const Commercial = () => {
  const sectors = [
    {
      icon: Hotel,
      title: "Hotels & Hospitality",
      text: "Curtain and furnishing solutions designed to complement guest rooms, suites, lounges, restaurants and hospitality spaces.",
    },
    {
      icon: GraduationCap,
      title: "Schools & Institutions",
      text: "Practical and thoughtfully designed window solutions for classrooms, libraries, activity spaces and institutional environments.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Corporate Offices",
      text: "Professional window furnishing solutions that balance privacy, light control, comfort and the visual identity of a workplace.",
    },
    {
      icon: Hospital,
      title: "Healthcare",
      text: "Functional furnishing solutions designed with privacy, practicality and the requirements of healthcare environments in mind.",
    },
  ];

  const capabilities = [
    "Project-based curtain solutions",
    "Made-to-measure requirements",
    "Large-scale supply",
    "Fabric and material selection",
    "Light & privacy control",
    "Installation coordination",
  ];

  return (
    <main className="w-full overflow-hidden bg-[#f8f8f6]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[65vh] sm:min-h-[70vh] flex items-center justify-center px-6 lg:px-20 overflow-hidden bg-[#f8f5ef]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60" />

        <div className="relative z-10 max-w-[900px] mx-auto text-center text-white">

          <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/60">
            Zynna Commercial
          </p>

          <h1 className="font-serif font-normal text-[46px] sm:text-[62px] lg:text-[80px] leading-[1.02] mt-5">
            Spaces Designed
            <br />
            <span className="italic">to Perform.</span>
          </h1>

          <p className="max-w-[680px] mx-auto mt-7 text-white/70 text-[14px] sm:text-[16px] leading-7">
            Thoughtfully considered curtain and furnishing solutions for
            commercial, hospitality, educational and institutional spaces.
          </p>

          <div className="mt-9">

            <a
              href="#commercial-enquiry"
              className="inline-flex items-center gap-3 bg-white text-[#222] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition"
            >
              Discuss Your Project
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>
      </section>


      {/* =========================================================
          INTRO
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

        <div className="max-w-[900px] mx-auto text-center">

          <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
            Commercial Furnishing
          </p>

          <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.08] text-[#242424] mt-4">
            Furnishing solutions
            <br />
            for spaces that serve many.
          </h2>

          <p className="mt-7 text-gray-600 text-[14px] sm:text-[16px] leading-8">
            Commercial spaces require a different approach. They need to
            look considered while remaining practical, durable and
            appropriate for the people who use them every day.
          </p>

          <p className="mt-4 text-gray-600 text-[14px] sm:text-[16px] leading-8">
            Zynna works with businesses, institutions, hospitality
            environments and project teams to create curtain and window
            furnishing solutions that work at scale.
          </p>

        </div>
      </section>


      {/* =========================================================
          IMAGE + CONTENT
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* IMAGE */}

          <div className="relative h-[420px] sm:h-[520px] lg:h-[650px] rounded-[22px] overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=90"
              alt="Zynna commercial space"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-5 left-5 right-5">

              <div className="bg-white/90 backdrop-blur-md rounded-xl p-5">

                <p className="uppercase tracking-[2px] text-[9px] text-gray-400">
                  Commercial By Zynna
                </p>

                <p className="font-serif text-xl text-[#252525] mt-2">
                  Designed for scale. Considered for detail.
                </p>

              </div>

            </div>

          </div>


          {/* CONTENT */}

          <div>

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Beyond Residential
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
              Every space
              <br />
              has a purpose.
            </h2>

            <p className="mt-7 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              From a hotel room that needs privacy and ambience to a
              classroom that needs practical light control, commercial
              furnishing has to respond to the way a space is used.
            </p>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Our approach combines design sensibility with project
              requirements to create solutions that are functional,
              consistent and visually refined.
            </p>


            <div className="mt-9 space-y-4">

              {[
                "Designed around the space",
                "Suitable for project requirements",
                "Material and fabric selection",
                "Attention to functionality",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <div className="w-7 h-7 rounded-full border border-black/10 flex items-center justify-center shrink-0">

                    <Check
                      size={14}
                      strokeWidth={1.5}
                    />

                  </div>

                  <span className="text-sm text-[#3d3d3d]">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          SECTORS
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-white">

        <div className="max-w-[1180px] mx-auto">

          <div className="max-w-[720px] mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Where We Work
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
              Solutions across sectors.
            </h2>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Different spaces have different requirements. Our commercial
              offering is designed to adapt to the needs of each environment.
            </p>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/[0.07] rounded-[20px] overflow-hidden">

            {sectors.map((sector, index) => {

              const Icon = sector.icon;

              return (
                <div
                  key={sector.title}
                  className={`
                    p-7 sm:p-8 lg:p-9
                    bg-[#f8f5ef]
                    min-h-[290px]
                    ${
                      index !== sectors.length - 1
                        ? "border-b sm:border-b-0 sm:border-r border-black/[0.07]"
                        : ""
                    }
                  `}
                >

                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center">

                    <Icon
                      size={19}
                      strokeWidth={1.4}
                    />

                  </div>

                  <h3 className="font-serif text-[25px] text-[#292929] mt-7">
                    {sector.title}
                  </h3>

                  <p className="mt-4 text-gray-500 text-[13px] leading-6">
                    {sector.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>


      {/* =========================================================
          SCHOOLS / HOTEL FEATURE
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

        <div className="max-w-[1180px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

            {/* HOTEL */}

            <div className="bg-white rounded-[22px] overflow-hidden border border-black/[0.05]">

              <div className="h-[300px] sm:h-[380px] overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=90"
                  alt="Hotel furnishing"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />

              </div>

              <div className="p-7 sm:p-9 lg:p-10">

                <p className="uppercase tracking-[3px] text-[10px] text-gray-400">
                  Hospitality
                </p>

                <h3 className="font-serif text-[32px] sm:text-[38px] text-[#242424] mt-3">
                  Hotels that feel considered.
                </h3>

                <p className="mt-5 text-gray-600 text-[14px] leading-7">
                  From guest rooms and suites to restaurants, lounges and
                  common areas, curtain solutions can play an important
                  role in creating atmosphere, comfort and privacy.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#292929]">
                  Hospitality Solutions
                  <ArrowUpRight size={16} />
                </div>

              </div>

            </div>


            {/* SCHOOL */}

            <div className="bg-white rounded-[22px] overflow-hidden border border-black/[0.05]">

              <div className="h-[300px] sm:h-[380px] overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=90"
                  alt="School interior"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />

              </div>

              <div className="p-7 sm:p-9 lg:p-10">

                <p className="uppercase tracking-[3px] text-[10px] text-gray-400">
                  Education
                </p>

                <h3 className="font-serif text-[32px] sm:text-[38px] text-[#242424] mt-3">
                  Spaces made for learning.
                </h3>

                <p className="mt-5 text-gray-600 text-[14px] leading-7">
                  Schools and educational environments need furnishing
                  solutions that support everyday use while maintaining
                  a comfortable and welcoming atmosphere.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#292929]">
                  Education Solutions
                  <ArrowUpRight size={16} />
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          CAPABILITIES
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

        <div className="max-w-[1100px] mx-auto">

          <div className="text-center max-w-[720px] mx-auto mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Our Capabilities
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
              Built around the project.
            </h2>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Commercial projects often require consistency, coordination
              and attention to detail. Our approach is built around those
              requirements.
            </p>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

            {capabilities.map((item, index) => (

              <div
                key={item}
                className="flex items-center gap-4 border border-black/[0.07] rounded-xl px-5 py-5 bg-[#f8f5ef]"
              >

                <span className="font-serif text-lg text-gray-300">
                  0{index + 1}
                </span>

                <span className="text-[13px] sm:text-sm text-[#3c3c3c]">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* =========================================================
          PROCESS
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

        <div className="max-w-[1100px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-20">

            <div>

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Working With Zynna
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] text-[#242424] mt-4 leading-[1.08]">
                From requirement
                <br />
                to installation.
              </h2>

              <p className="mt-5 text-gray-600 text-[14px] leading-7">
                We work with project teams to understand requirements,
                develop suitable solutions and coordinate the details
                needed to bring the project together.
              </p>

            </div>


            <div className="space-y-0">

              {[
                {
                  number: "01",
                  title: "Project Discussion",
                  text: "Understand the project, space, timelines and furnishing requirements.",
                },
                {
                  number: "02",
                  title: "Selection & Planning",
                  text: "Explore suitable fabrics, finishes, measurements and solution options.",
                },
                {
                  number: "03",
                  title: "Execution",
                  text: "Coordinate production and delivery according to the project requirements.",
                },
                {
                  number: "04",
                  title: "Installation",
                  text: "Bring the final furnishing solution together with attention to detail.",
                },
              ].map((item) => (

                <div
                  key={item.number}
                  className="flex gap-5 sm:gap-7 py-6 border-b border-black/[0.08]"
                >

                  <span className="font-serif text-xl text-gray-300">
                    {item.number}
                  </span>

                  <div>

                    <h3 className="font-serif text-[24px] text-[#292929]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-500 text-[13px] leading-6 max-w-[520px]">
                      {item.text}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          BRAND STATEMENT
      ========================================================= */}
      <section className="py-24 sm:py-28 lg:py-32 px-6 lg:px-20 bg-white">

        <div className="max-w-[900px] mx-auto text-center">

          <div className="w-10 h-px bg-[#333] mx-auto mb-9" />

          <blockquote className="font-serif italic text-[30px] sm:text-[42px] lg:text-[50px] leading-[1.2] text-[#292929]">
            “Thoughtful furnishing for spaces
            <br />
            that bring people together.”
          </blockquote>

          <p className="mt-7 uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
            Commercial by Zynna
          </p>

        </div>
      </section>


    

    </main>
  );
};

export default Commercial;

