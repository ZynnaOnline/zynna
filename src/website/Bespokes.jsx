import React from "react";
import {
  ArrowUpRight,
  Ruler,
  Sparkles,
  Layers3,
  PenTool,
  Check,
} from "lucide-react";

const Bespokes = () => {
  const bespokeFeatures = [
    {
      icon: Ruler,
      title: "Made to Measure",
      text: "Every detail is developed around the dimensions, proportions and requirements of your space.",
    },
    {
      icon: PenTool,
      title: "Designed Around You",
      text: "From material and texture to finish and detailing, every choice can be tailored to your vision.",
    },
    {
      icon: Layers3,
      title: "Curated Materials",
      text: "Explore a considered selection of fabrics, textures, finishes and furnishing elements.",
    },
    {
      icon: Sparkles,
      title: "Distinctive Details",
      text: "Thoughtful detailing brings individuality and character to every bespoke creation.",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Understand",
      text: "We begin by understanding your space, lifestyle, preferences and requirements.",
    },
    {
      number: "02",
      title: "Explore",
      text: "Together we explore materials, textures, colours, proportions and design possibilities.",
    },
    {
      number: "03",
      title: "Create",
      text: "Our team translates the chosen direction into a carefully considered bespoke solution.",
    },
    {
      number: "04",
      title: "Deliver",
      text: "Every detail is brought together with attention to finish, quality and the final experience.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-[#f8f8f6]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[65vh] sm:min-h-[70vh] flex items-center justify-center px-6 lg:px-20 overflow-hidden bg-[#202020]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/pvxnpawn/image/upload/v1787638907/zynna_home.._kvwaka.png')",
          }}
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60" />

        <div className="relative z-10 max-w-[900px] mx-auto text-center text-white">

          <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/60">
            The Zynna Bespoke
          </p>

          <h1 className="font-serif font-normal text-[48px] sm:text-[64px] lg:text-[82px] leading-[1] mt-5">
            Made for You.
            <br />
            <span className="italic">Made Different.</span>
          </h1>

          <p className="max-w-[680px] mx-auto mt-7 text-white/70 text-[14px] sm:text-[16px] leading-7">
            Bespoke furnishing created around your space, your
            requirements and your individual sense of style.
          </p>

          <div className="mt-9">

            <a
              href="#bespoke-enquiry"
              className="inline-flex items-center gap-3 bg-white text-[#222] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition"
            >
              Begin Your Bespoke
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>
      </section>


      {/* =========================================================
          INTRODUCTION
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-[#f8f5ef]">

        <div className="max-w-[900px] mx-auto text-center">

          <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
            Bespoke by Zynna
          </p>

          <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.08] text-[#242424] mt-4">
            Because some spaces
            <br />
            deserve something personal.
          </h2>

          <p className="mt-7 text-gray-600 text-[14px] sm:text-[16px] leading-8">
            At Zynna, we believe furnishing should feel connected to the
            people and spaces it belongs to. Bespoke allows us to move
            beyond standard solutions and create something considered
            specifically for you.
          </p>

          <p className="mt-4 text-gray-600 text-[14px] sm:text-[16px] leading-8">
            Whether it is a particular window, an entire room, a private
            residence or a larger project, our bespoke approach brings
            together design, material, craftsmanship and attention to
            detail.
          </p>

        </div>
      </section>


      {/* =========================================================
          FEATURE IMAGE + STORY
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-white">

        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Image */}

          <div className="relative h-[420px] sm:h-[520px] lg:h-[650px] rounded-[22px] overflow-hidden">

            <img
              src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787552357/ChatGPT_Image_Aug_8_2026_11_24_50_AM.png"
              alt="Zynna bespoke interior"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-5 left-5 right-5">

              <div className="bg-white/90 backdrop-blur-md rounded-xl p-5">

                <p className="uppercase tracking-[2px] text-[9px] text-gray-400">
                  Bespoke Philosophy
                </p>

                <p className="font-serif text-xl text-[#252525] mt-2">
                  Thoughtful design. Personal expression.
                </p>

              </div>

            </div>

          </div>


          {/* Content */}

          <div>

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Beyond Standard
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
              Your space.
              <br />
              Your vision.
              <br />
              Your Zynna.
            </h2>

            <p className="mt-7 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Bespoke is about creating furnishing solutions that feel
              naturally at home in their surroundings. We consider the
              architecture, light, proportions and character of a space
              before shaping the final solution.
            </p>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              From the initial conversation through material selection,
              detailing and execution, the process remains personal and
              collaborative.
            </p>


            {/* Highlights */}

            <div className="mt-9 space-y-4">

              {[
                "Tailored to your space",
                "Curated material selections",
                "Personalised design direction",
                "Attention to every detail",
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
          WHAT WE BESPOKE
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

        <div className="max-w-[1180px] mx-auto">

          <div className="max-w-[700px] mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Our Approach
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] text-[#242424] mt-3">
              Bespoke, down to the detail.
            </h2>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Every bespoke project begins with understanding. We combine
              your requirements with our experience to create furnishing
              that feels considered, purposeful and personal.
            </p>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/[0.07] rounded-[20px] overflow-hidden">

            {bespokeFeatures.map((item, index) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`
                    p-7 sm:p-8 lg:p-9
                   bg-white
                    min-h-[270px]
                    ${
                      index !== bespokeFeatures.length - 1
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
                    {item.title}
                  </h3>

                  <p className="mt-4 text-gray-500 text-[13px] leading-6">
                    {item.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>


      {/* =========================================================
          PROCESS
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

        <div className="max-w-[1100px] mx-auto">

          <div className="text-center max-w-[700px] mx-auto mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              The Process
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
              From idea to reality.
            </h2>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              A collaborative process designed to make your bespoke
              experience as thoughtful as the final result.
            </p>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {process.map((item) => (

              <div
                key={item.number}
                className="bg-white rounded-[18px] p-7 sm:p-8 min-h-[250px] border border-black/[0.05]"
              >

                <span className="font-serif text-[28px] text-gray-300">
                  {item.number}
                </span>

                <h3 className="font-serif text-[26px] text-[#282828] mt-7">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-500 text-[13px] leading-6">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* =========================================================
          BESPOKE FOR EVERY SPACE
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

        <div className="max-w-[1180px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            <div>

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Made For Different Spaces
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
                From one window
                <br />
                to an entire project.
              </h2>

              <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Bespoke by Zynna can be shaped around different scales,
                spaces and requirements. The approach remains personal
                whether the project is intimate or expansive.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">

                {[
                  "Private Homes",
                  "Luxury Residences",
                  "Hospitality",
                  "Commercial Spaces",
                  "Interior Projects",
                  "Special Commissions",
                ].map((item) => (

                  <div
                    key={item}
                    className="border border-black/[0.08] rounded-xl px-4 py-4 text-[12px] text-[#444]"
                  >
                    {item}
                  </div>

                ))}

              </div>

            </div>


            <div className="h-[420px] sm:h-[500px] lg:h-[600px] rounded-[22px] overflow-hidden">

              <img
                src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787552357/ChatGPT_Image_Aug_7_2026_05_24_37_PM.png"
                alt="Bespoke Zynna space"
                className="w-full h-full object-cover"
              />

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

          <h2 className="font-serif italic text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.2] text-[#292929]">
            “Good design fits a space.
            <br />
            Great design belongs to it.”
          </h2>

          <p className="mt-7 uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
            Bespoke by Zynna
          </p>

        </div>
      </section>


 

    </main>
  );
};

export default Bespokes;

