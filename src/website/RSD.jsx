import React, { useEffect } from "react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Palette,
  Layers3,
  Ruler,
  Lightbulb,
  Building2,
} from "lucide-react";

import Form from "../component/Form";

/*
|--------------------------------------------------------------------------
| RSD SERVICES
|--------------------------------------------------------------------------
| Change titles / descriptions here if you want to modify the services.
*/

const designServices = [
  {
    number: "01",
    title: "Design Consultation",
    icon: Compass,
    description:
      "A focused consultation to understand your space, requirements, challenges and design direction, followed by practical guidance on what to do next.",
  },
  {
    number: "02",
    title: "Design Direction",
    icon: Palette,
    description:
      "Get professional direction on the overall look, feel, proportions, colours, materials and visual language of your space.",
  },
  {
    number: "03",
    title: "Concept & Design Guidance",
    icon: Lightbulb,
    description:
      "Refine your ideas into a stronger design concept with guidance on layout, aesthetics, functionality and the details that bring the concept together.",
  },
  {
    number: "04",
    title: "Material & Finish Selection",
    icon: Layers3,
    description:
      "Make better decisions around materials, finishes, fabrics, colours and detailing so the final space feels cohesive and intentional.",
  },
  {
    number: "05",
    title: "Execution Guidance",
    icon: Ruler,
    description:
      "Move from design to execution with practical guidance that helps you communicate the design intent and maintain consistency during implementation.",
  },
];

/*
|--------------------------------------------------------------------------
| WHAT RSD CAN HELP WITH
|--------------------------------------------------------------------------
*/

const designAreas = [
  "Residential Interiors",
  "Hospitality & Commercial Spaces",
  "Interior Styling & Visual Direction",
  "Furniture & Furnishing Selection",
  "Material & Finish Selection",
  "Colour & Design Language",
  "Space Planning & Design Decisions",
  "Execution & Vendor Guidance",
];

/*
|--------------------------------------------------------------------------
| PROCESS
|--------------------------------------------------------------------------
*/

const process = [
  {
    number: "01",
    title: "Understand",
    text:
      "We begin by understanding your space, requirements, existing ideas, priorities and the challenges you are facing.",
  },
  {
    number: "02",
    title: "Guide",
    text:
      "You receive clear design direction based on the project, helping you make confident decisions instead of working through endless options.",
  },
  {
    number: "03",
    title: "Refine",
    text:
      "Ideas, materials, finishes and visual elements are refined into a more cohesive and considered design direction.",
  },
  {
    number: "04",
    title: "Execute",
    text:
      "Where required, RSD provides practical guidance to help carry the intended design language into execution.",
  },
];

/*
|--------------------------------------------------------------------------
| RSD CHARGES
|--------------------------------------------------------------------------
| IMPORTANT:
| These are editable example charges because the supplied files did not
| contain confirmed RSD pricing.
*/

const pricing = [
  {
    number: "01",
    title: "Design Guidance Session",
    price: "₹10,000",
    duration: "60–90 Minute Session",
    description:
      "A focused one-to-one session for clients who need professional direction before making important design decisions.",
    includes: [
      "Project discussion",
      "Design direction",
      "Practical recommendations",
      "Material / colour / finish guidance",
      "Clear next-step direction",
    ],
  },
  {
    number: "02",
    title: "Design Direction Package",
    price: "Custom Quote",
    duration: "Based on Project Scope",
    description:
      "For clients who need deeper involvement in developing and refining the design direction of a space.",
    includes: [
      "Project assessment",
      "Concept direction",
      "Design refinement",
      "Material & finish guidance",
      "Design review",
    ],
  },
  {
    number: "03",
    title: "Execution Guidance",
    price: "Custom Quote",
    duration: "Based on Project Scope",
    description:
      "For clients who already have a design but need professional guidance while moving from drawings and concepts into execution.",
    includes: [
      "Design review",
      "Execution guidance",
      "Material & finish review",
      "Design consistency checks",
      "Practical recommendations",
    ],
  },
];

/*
|--------------------------------------------------------------------------
| RSD COMPONENT
|--------------------------------------------------------------------------
*/

const RSD = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen  text-[#454545]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative w-full min-h-[80vh] sm:min-h-[100vh] flex items-center justify-center overflow-hidden bg-[#f8f5ef]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/pvxnpawn/image/upload/v1787639993/1.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/70" />

        <div className="relative z-10 max-w-[950px] mx-auto px-6 text-center text-white">

          <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/65">
            Reteish Sharma Design
          </p>

          <h1 className="font-serif font-normal text-[55px] sm:text-[72px] md:text-[90px] lg:text-[110px] leading-[0.95] mt-5">
            RSD
          </h1>

          <p className="max-w-[650px] mx-auto mt-7 text-white/75 text-[14px] sm:text-[16px] leading-7">
            Design ability, direction and guidance for clients who want
            to make better decisions and create spaces with intention.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-9">

          

          </div>

        </div>

      </section>


      {/* =========================================================
          INTRODUCTION
      ========================================================= */}

      <section className="pt-20 md:pt-28 pb-20 md:pb-28 bg-white">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
                Reteish Sharma Design
              </p>

              <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[68px] lg:text-[78px] font-normal leading-[0.98] tracking-[-0.03em] text-[#454545]">
                Good design
                <br />
                starts with
                <br />
                good direction.
              </h2>

              <div className="w-16 h-px bg-[#777] mt-8" />

            </div>

            <div className="lg:col-span-5 lg:pt-8">

              <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
                RSD provides design consultation, creative direction and
                practical guidance for clients who want clarity before
                committing to design decisions.
              </p>

              <p className="mt-6 text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
                Whether you are developing a new space, refining an
                existing concept or simply need an experienced perspective,
                RSD helps turn ideas into more thoughtful and confident
                design decisions.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          WHAT RSD IS
      ========================================================= */}

      <section className="border-t border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-2 border-l border-[#c9c8c2]">

            {/* LEFT */}

            <div className="border-r border-b border-[#c9c8c2] bg-[#f8f5ef] p-8 sm:p-10 md:p-14 lg:p-16 min-h-[380px]">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-7">
                The RSD Approach
              </p>

              <h2 className="font-serif text-[38px] sm:text-[46px] md:text-[54px] leading-[1.05] font-normal text-[#454545]">
                Design
                <br />
                guidance
                <br />
                with experience.
              </h2>

              <div className="w-12 h-px bg-[#777] mt-8" />

            </div>

            {/* RIGHT */}

            <div className="border-r border-b border-[#c9c8c2]  p-8 sm:p-10 md:p-14 lg:p-16">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-7">
                What RSD Does
              </p>

              <p className="text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                RSD is a design-led practice focused on helping clients
                make better design decisions through professional
                perspective, creative direction and practical guidance.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                The goal is not simply to make something look beautiful.
                It is to create a design that works for the space, the
                people using it and the experience it is intended to create.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                From the first idea to material selection and execution,
                RSD helps bring clarity to the decisions that shape the
                final result.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          WHAT RSD CAN HELP WITH
      ========================================================= */}

      <section className="py-20 md:py-28 lg:py-32 bg-white]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="max-w-[760px] mb-14 md:mb-20">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
              Design Capabilities
            </p>

            <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
              Where RSD can
              <br />
              help you.
            </h2>

            <div className="w-16 h-px bg-[#777] mt-8" />

            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[650px]">
              RSD can support individual design decisions as well as
              broader design direction, depending on the requirements
              of your project.
            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">

            {designAreas.map((item, index) => (

              <div
                key={item}
                className="bg-white border border-[#d1d0ca] p-6 sm:p-8 md:p-9 min-h-[150px] sm:min-h-[180px] flex flex-col justify-between"
              >

                <span className="font-serif text-[25px] md:text-[30px] text-[#b7b5ae]">
                  0{index + 1}
                </span>

                <p className="font-serif text-[19px] sm:text-[22px] md:text-[25px] leading-[1.15] text-[#454545] mt-8">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================================
          SERVICES
      ========================================================= */}

      <section
        id="services"
        className="py-20 md:py-28 lg:py-32  border-y border-[#d1d0ca] bg-[#f8f5ef]"
      >

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="max-w-[780px] mb-14 md:mb-20">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
              Design Services
            </p>

            <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
              Choose the level
              <br />
              of guidance you need.
            </h2>

            <div className="w-16 h-px bg-[#777] mt-8" />

            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[650px]">
              Some clients need a single expert opinion. Others need
              deeper involvement throughout the design process. RSD can
              be structured around the level of support your project needs.
            </p>

          </div>

          <div className="border-t border-[#d1d0ca]">

            {designServices.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="grid grid-cols-1 md:grid-cols-[90px_300px_1fr] gap-6 md:gap-8 py-10 md:py-12 border-b border-[#d1d0ca]"
                >

                  <div>

                    <span className="font-serif text-[28px] md:text-[32px] text-[#b7b5ae]">
                      {item.number}
                    </span>

                  </div>

                  <div>

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center">

                        <Icon
                          size={17}
                          strokeWidth={1.4}
                        />

                      </div>

                    </div>

                    <h3 className="font-serif text-[27px] md:text-[32px] leading-[1.15] text-[#454545] mt-5">
                      {item.title}
                    </h3>

                  </div>

                  <div>

                    <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[620px]">
                      {item.description}
                    </p>

                  </div>

                </div>
              );

            })}

          </div>

        </div>

      </section>


      {/* =========================================================
          HOW IT WORKS
      ========================================================= */}

      <section className="py-20 md:py-28 lg:py-32 bg-white">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">

            <div>

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
                The Process
              </p>

              <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
                From idea
                <br />
                to clarity.
              </h2>

              <div className="w-16 h-px bg-[#777] mt-8" />

              <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[500px]">
                Every project starts with understanding what you actually
                need. From there, RSD provides focused design guidance
                without unnecessary complexity.
              </p>

            </div>


            <div className="border-t border-[#d1d0ca]">

              {process.map((item) => (

                <div
                  key={item.number}
                  className="flex gap-6 sm:gap-8 py-8 md:py-10 border-b border-[#d1d0ca]"
                >

                  <span className="font-serif text-xl md:text-2xl text-[#b7b5ae]">
                    {item.number}
                  </span>

                  <div>

                    <h3 className="font-serif text-[27px] md:text-[32px] text-[#454545]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[14px] md:text-[15px] leading-[1.8] text-[#666] max-w-[560px]">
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
          ABOUT RETEISH
      ========================================================= */}

      <section className="py-20 md:py-28 lg:py-32 border-b border-[#d1d0ca] bg-[#f8f5ef]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">

            <div className="lg:col-span-5">

              <div className="relative h-[500px] sm:h-[600px] lg:h-[680px] rounded-[20px] overflow-hidden">

                <img
                  src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg"
                  alt="Reteish Sharma"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>


            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
                About Reteish Sharma
              </p>

              <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[0.98] font-normal text-[#454545]">
                Experience
                <br />
                behind the
                <br />
                direction.
              </h2>

              <div className="w-16 h-px bg-[#777] mt-8" />

              <p className="mt-8 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                Reteish Sharma is an entrepreneur and private business
                coach who works with founders and businesses with a focus
                on clarity, intention and control.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                He is the founder of Zynna, Wedcovers, Drapeskart and
                Decor Guild — businesses spanning home furnishings,
                hotel FF&E and custom window dressings.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                His experience across furnishings, hospitality, interiors
                and business brings a practical perspective to design —
                connecting creative thinking with real-world execution.
              </p>

              <div className="mt-9 pt-7 border-t border-[#d1d0ca]">

                <p className="text-[11px] md:text-xs leading-6 text-[#777] uppercase tracking-[0.08em]">
                  Entrepreneur · Designer · Private Business Coach
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          WHO RSD IS FOR
      ========================================================= */}

      <section className="py-20 md:py-28 lg:py-32 ">

        <div className="max-w-[1100px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16 text-center">

          <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
            Who It Is For
          </p>

          <h2 className="font-serif text-[42px] sm:text-[52px] lg:text-[60px] leading-[1.05] text-[#454545]">
            For clients who want
            <br />
            better design decisions.
          </h2>

          <div className="w-16 h-px bg-[#777] mx-auto mt-8" />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-12">

            {[
              "Homeowners",
              "Property Developers",
              "Hospitality Projects",
              "Business Owners",
              "Interior Projects",
              "Design Professionals",
            ].map((item) => (

              <div
                key={item}
                className="bg-white border border-[#d1d0ca] px-4 py-6 sm:py-7 text-[11px] sm:text-sm text-[#454545]"
              >
                {item}
              </div>

            ))}

          </div>

        </div>

      </section>


    



    </main>
  );
};

export default RSD;

