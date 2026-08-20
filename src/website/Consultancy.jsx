import React from "react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Target,
  TrendingUp,
  Layers3,
} from "lucide-react";

const Consultancy = () => {
  const programs = [
    {
      number: "01",
      title: "30 Min. Brand Blueprint Discovery Call",
      description:
        "A personalised 1:1 session with Reteish Sharma to assess your business, identify where you’re stuck, clarify your direction, and solve your branding challenges.",
      icon: Compass,
    },
    {
      number: "02",
      title: "Legacy Brand Mentorship (1:1)",
      description:
        "An exclusive mentorship experience with complete support and in-person sessions where Reteish Sharma personally guides you and fixes the problems holding you back.",
      icon: Target,
    },
    {
      number: "03",
      title: "The Legacy Brand Setup Suite",
      description:
        "A high-touch brand transformation program where Reteish Sharma personally ensures your brand is fully set up, optimized, and ready for long-term success.",
      icon: Layers3,
    },
  ];

  const outcomes = [
    "Clarify your premium brand position and offers",
    "Attract and convert higher-value clients consistently",
    "Scale without sacrificing margins or quality",
  ];

  const approach = [
    {
      number: "01",
      title: "Clarity",
      text: "Understand where your business stands and identify the areas holding your growth back.",
    },
    {
      number: "02",
      title: "Positioning",
      text: "Clarify your premium brand position, offers and the value you bring to your market.",
    },
    {
      number: "03",
      title: "Execution",
      text: "Turn the strategy into practical systems and actions that move your business forward.",
    },
    {
      number: "04",
      title: "Growth",
      text: "Build repeatable, profitable growth without sacrificing margins, quality or control.",
    },
  ];
  
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted");

    alert("Thank you! Your enquiry has been submitted.");
  };

  return (
    <>
    <main className="w-full overflow-hidden bg-[#f8f8f6]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[68vh] sm:min-h-[72vh] flex items-center justify-center px-6 lg:px-20 overflow-hidden bg-[#202020]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70" />

        <div className="relative z-10 max-w-[950px] mx-auto text-center text-white">

          <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/55">
            Consultancy by Reteish Sharma
          </p>

          <h1 className="font-serif font-normal text-[46px] sm:text-[62px] lg:text-[82px] leading-[1.02] mt-5">
            Build a Brand
            <br />
            <span className="italic">That Becomes a Legacy.</span>
          </h1>

          <p className="max-w-[690px] mx-auto mt-7 text-white/70 text-[14px] sm:text-[16px] leading-7">
            Practical, experience-led mentorship for founders who want to
            scale with clarity and control.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-9">

            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-3 bg-white text-[#222] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition"
            >
              Explore Programs
              <ArrowUpRight size={16} />
            </a>

            <a
              href="#book"
              className="inline-flex items-center justify-center border border-white/25 text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-white hover:text-[#222] transition"
            >
              Book a Session
            </a>

          </div>

        </div>
      </section>


      {/* =========================================================
          INTRODUCTION
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

        <div className="max-w-[900px] mx-auto text-center">

          <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
            The Legacy Brand Blueprint
          </p>

          <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.08] text-[#242424] mt-4">
            Stop building projects.
            <br />
            Start building a brand.
          </h2>

          <p className="mt-7 text-gray-600 text-[14px] sm:text-[16px] leading-8">
            The consultancy is designed for entrepreneurs and business
            owners in the interior and construction space who want to
            build premium brands and create repeatable, profitable growth.
          </p>

          <p className="mt-4 text-gray-600 text-[14px] sm:text-[16px] leading-8">
            The focus is practical and experience-led — bringing clarity
            to positioning, client acquisition, execution, systems and
            sustainable growth.
          </p>

        </div>
      </section>


      {/* =========================================================
          ABOUT RETEISH
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f8f6]">

        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* IMAGE */}

          <div className="relative h-[440px] sm:h-[540px] lg:h-[650px] rounded-[22px] overflow-hidden">

            <img
              src="https://picsum.photos/1000/1300?random=41"
              alt="Reteish Sharma"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-5 left-5 right-5">

              <div className="bg-white/90 backdrop-blur-md rounded-xl p-5">

                <p className="uppercase tracking-[2px] text-[9px] text-gray-400">
                  Reteish Sharma
                </p>

                <p className="font-serif text-xl text-[#252525] mt-2">
                  Entrepreneur & Private Business Coach
                </p>

              </div>

            </div>

          </div>


          {/* CONTENT */}

          <div>

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              About Reteish Sharma
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
              Experience
              <br />
              turned into
              <br />
              a blueprint.
            </h2>

            <p className="mt-7 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Reteish Sharma is an entrepreneur and private business coach
              who works with founders that want to scale with clarity and
              control.
            </p>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              He is the founder of Zynna, Wedcovers, Drapeskart and Decor
              Guild — leading brands in home furnishings, hotel FF&E and
              custom window dressings with a strong global presence.
            </p>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Through Zynna, he has partnered with leading hotel chains,
              delivering value-engineered bespoke window solutions across
              India and international markets.
            </p>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Today, Reteish provides practical, experience-led mentorship
              focused on execution, systems and sustainable growth.
            </p>

            <div className="mt-7 pt-6 border-t border-black/[0.08]">

              <p className="text-xs text-gray-400 leading-6">
                Born and raised in Delhi · Springdales School · Hansraj
                College · Design foundation from NID Ahmedabad
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          WHAT YOU GET
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-white">

        <div className="max-w-[1100px] mx-auto">

          <div className="text-center max-w-[700px] mx-auto mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              What You’ll Get
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
              Clarity. Positioning. Growth.
            </h2>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              The Legacy Brand Blueprint focuses on the practical areas
              that can transform how your business is positioned and grown.
            </p>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {outcomes.map((item, index) => (

              <div
                key={item}
                className="bg-[#f8f8f6] border border-black/[0.06] rounded-[18px] p-7 sm:p-9 min-h-[230px]"
              >

                <span className="font-serif text-[30px] text-gray-300">
                  0{index + 1}
                </span>

                <div className="mt-8 flex gap-3">

                  <Check
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0"
                  />

                  <h3 className="font-serif text-[25px] leading-[1.2] text-[#292929]">
                    {item}
                  </h3>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* =========================================================
          PROGRAMS
      ========================================================= */}
      <section
        id="programs"
        className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-[#f1f1ed]"
      >

        <div className="max-w-[1180px] mx-auto">

          <div className="max-w-[760px] mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Choose Your Legacy Path
            </p>

            <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.08] text-[#242424] mt-3">
              Select the program
              <br />
              that matches your vision.
            </h2>

          </div>


          <div className="space-y-4">

            {programs.map((program) => {

              const Icon = program.icon;

              return (
                <article
                  key={program.number}
                  className="bg-white rounded-[20px] border border-black/[0.06] p-7 sm:p-9 lg:p-11"
                >

                  <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr_auto] gap-6 lg:gap-10 items-start">

                    {/* NUMBER */}

                    <div>

                      <span className="font-serif text-[30px] text-gray-300">
                        {program.number}
                      </span>

                    </div>


                    {/* CONTENT */}

                    <div>

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center">

                          <Icon
                            size={17}
                            strokeWidth={1.4}
                          />

                        </div>

                        <p className="uppercase tracking-[2px] text-[9px] text-gray-400">
                          Legacy Brand Blueprint
                        </p>

                      </div>

                      <h3 className="font-serif text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.1] text-[#252525] mt-5">
                        {program.title}
                      </h3>

                      <p className="max-w-[720px] mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                        {program.description}
                      </p>

                    </div>


                    {/* BUTTON */}

                    <div className="lg:pt-2">

                      <a
                        href="#book"
                        className="inline-flex items-center justify-center gap-2 bg-[#222] text-white px-6 py-3 rounded-full text-sm hover:bg-black transition whitespace-nowrap"
                      >
                        Explore
                        <ArrowUpRight size={15} />
                      </a>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </div>
      </section>


      {/* =========================================================
          APPROACH
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

        <div className="max-w-[1100px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-20">

            <div>

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                The Approach
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
                Practical
                <br />
                mentorship.
                <br />
                Real execution.
              </h2>

              <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                The methodology is built around practical experience,
                systems and sustainable growth rather than theory alone.
              </p>

            </div>


            <div>

              {approach.map((item) => (

                <div
                  key={item.number}
                  className="flex gap-5 sm:gap-7 py-7 border-b border-black/[0.08]"
                >

                  <span className="font-serif text-xl text-gray-300">
                    {item.number}
                  </span>

                  <div>

                    <h3 className="font-serif text-[27px] text-[#292929]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-500 text-[13px] sm:text-[14px] leading-6 max-w-[550px]">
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
          WHO IT IS FOR
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f8f6]">

        <div className="max-w-[1100px] mx-auto text-center">

          <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
            Built For Founders
          </p>

          <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
            For entrepreneurs ready
            <br />
            to build something lasting.
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-12">

            {[
              "Interior Entrepreneurs",
              "Construction Businesses",
              "Design Studios",
              "Contractors",
              "Architecture Firms",
              "Growing Founders",
            ].map((item) => (

              <div
                key={item}
                className="bg-white border border-black/[0.06] rounded-xl px-4 py-5 sm:py-6 text-[11px] sm:text-sm text-[#3c3c3c]"
              >
                {item}
              </div>

            ))}

          </div>

        </div>
      </section>


    </main>


          {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}
      <div className="w-full bg-white text-[#1a1a1a]">
        {/* =====================================================
       MAIN CONTAINER
  ===================================================== */}

        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 py-16 md:py-24">
          {/* =====================================================
        FORM AREA
    ===================================================== */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 pt-14 md:pt-20">
            {/* FORM LABEL */}
            <div className="lg:col-span-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-5">
                Enquiry Form
              </p>

              <h3 className="text-[32px] sm:text-[38px] md:text-[46px] font-light leading-[1.08] tracking-[-0.02em]">
                Tell Us About
                <br className="hidden sm:block" />
                Your Requirement
              </h3>
            </div>

            {/* FORM */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#e7e1d8]"
              >
                {/* FULL NAME */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Full Name <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    required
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
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* EMAIL */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Email Address <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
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
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* PHONE */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Phone Number <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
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
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* MESSAGE */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Project Requirement
                  </label>

                  <textarea
                    name="message"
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
                leading-8
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* SUBMIT */}
                <div className="pt-8 md:pt-10">
                  <button
                    type="submit"
                    className="
                inline-flex
                items-center
                justify-center
                bg-[#832a32]
                hover:bg-[#6f2229]
                text-white
                px-8
                sm:px-10
                py-4
                rounded-full
                text-[11px]
                sm:text-xs
                tracking-[0.18em]
                uppercase
                transition-all
                duration-300
                shadow-sm
              "
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>

    </>
  );
};

export default Consultancy;