import React, { useEffect } from "react";

const designServices = [
  {
    number: "01",
    title: "Brand & Design Direction",
    description:
      "Develop a clear design direction that reflects your vision, strengthens your identity and creates consistency across every touchpoint of your business.",
  },
  {
    number: "02",
    title: "Space & Visual Identity",
    description:
      "Bring together spatial thinking, visual language and detailing to create environments that communicate a distinctive and premium identity.",
  },
  {
    number: "03",
    title: "Concept Development",
    description:
      "Translate ideas into refined concepts through thoughtful visual direction, material choices, detailing and design development.",
  },
  {
    number: "04",
    title: "Design Detailing",
    description:
      "Focus on the finer details that elevate a space or brand, creating a considered experience rather than simply completing a project.",
  },
  {
    number: "05",
    title: "Execution Guidance",
    description:
      "Move from concept to execution with practical guidance that helps maintain the intended quality, design language and overall vision.",
  },
];

const designFocus = [
  "Interior & Spatial Design",
  "Brand Identity & Direction",
  "Design Development",
  "Material & Detailing",
  "Visual Presentation",
  "Premium Design Experiences",
];

const RSD = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9f5] text-[#454545]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-end">

            {/* HERO LEFT */}
            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-5">
                Reteish Sharma Design
              </p>

              <h1 className="font-serif text-[52px] sm:text-[64px] md:text-[78px] lg:text-[94px] font-normal leading-[0.94] tracking-[-0.025em] text-[#454545]">
                RSD
              </h1>

              <div className="w-16 h-px bg-[#777] mt-8" />

            </div>

            {/* HERO RIGHT */}
            <div className="lg:col-span-5">

              <p className="font-serif text-[25px] sm:text-[28px] md:text-[32px] leading-[1.3] text-[#555] max-w-lg">
                Design with
                <br />
                intention and identity.
              </p>

              <p className="mt-6 text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
                A design-focused practice by Reteish Sharma,
                creating thoughtful spaces, visual identities and
                premium experiences through a combination of
                strategy, creativity and detail.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          HERO IMAGE
      ========================================================= */}
      <section className="pb-16 md:pb-24">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="relative h-[320px] sm:h-[450px] md:h-[560px] lg:h-[680px] rounded-[20px] md:rounded-[24px] overflow-hidden">

            <img
              src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg"
              alt="Reteish Sharma Design"
              className="w-full h-full object-cover"
            />

          </div>

        </div>

      </section>

      {/* =========================================================
          ABOUT RSD
      ========================================================= */}
      <section className="border-t border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-2 border-l border-[#c9c8c2]">

            {/* LEFT */}
            <div className="border-r border-b border-[#c9c8c2] bg-[#f5f3ed] p-8 sm:p-10 md:p-14 lg:p-16 min-h-[360px]">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-7">
                About
              </p>

              <h2 className="font-serif text-[38px] sm:text-[46px] md:text-[54px] leading-[1.05] font-normal text-[#454545]">
                Design that
                <br />
                goes beyond
                <br />
                appearance.
              </h2>

              <div className="w-12 h-px bg-[#777] mt-8" />

            </div>

            {/* RIGHT */}
            <div className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-8 sm:p-10 md:p-14 lg:p-16">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-7">
                Reteish Sharma Design
              </p>

              <p className="text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                RSD is a design-led practice focused on creating
                thoughtful, distinctive and premium design experiences.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                The approach combines experience in interiors,
                furnishings, business and brand building to create
                design that is not only visually refined, but also
                purposeful and commercially relevant.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                Every project is approached with attention to
                proportion, material, detailing, identity and the
                experience created for the people who interact with it.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          ABOUT RETEISH
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32 border-b border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">

            {/* IMAGE */}
            <div className="lg:col-span-5">

              <div className="relative h-[500px] sm:h-[600px] lg:h-[680px] rounded-[20px] overflow-hidden">

                <img
                  src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg"
                  alt="Reteish Sharma"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

            {/* CONTENT */}
            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
                About Reteish Sharma
              </p>

              <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[0.98] font-normal text-[#454545]">
                Experience
                <br />
                turned into
                <br />
                design.
              </h2>

              <div className="w-16 h-px bg-[#777] mt-8" />

              <p className="mt-8 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                Reteish Sharma is an entrepreneur and private business
                coach who works with founders who want to build with
                clarity, intention and control.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                He is the founder of Zynna, Wedcovers, Drapeskart and
                Decor Guild — leading brands in home furnishings,
                hotel FF&E and custom window dressings with a strong
                global presence.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                His experience across furnishings, hospitality,
                interiors and business gives RSD a perspective that
                connects design thinking with real-world execution.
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
          DESIGN FOCUS
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="max-w-[760px] mb-14 md:mb-20">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
              Design Focus
            </p>

            <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
              A considered
              <br />
              approach to design.
            </h2>

            <div className="w-16 h-px bg-[#777] mt-8" />

            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[650px]">
              RSD brings together creative direction, design thinking
              and practical experience to develop distinctive
              environments and identities.
            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">

            {designFocus.map((item, index) => (

              <div
                key={item}
                className="bg-[#f5f3ed] border border-[#d1d0ca] p-6 sm:p-8 md:p-10 min-h-[150px] sm:min-h-[180px] flex flex-col justify-between"
              >

                <span className="font-serif text-[25px] md:text-[30px] text-[#b7b5ae]">
                  0{index + 1}
                </span>

                <p className="font-serif text-[20px] sm:text-[24px] md:text-[27px] leading-[1.15] text-[#454545] mt-8">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================================================
          PROCESS
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32 bg-[#f5f3ed] border-y border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="mb-14 md:mb-20">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
              The Approach
            </p>

            <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
              From idea
              <br />
              to execution.
            </h2>

            <div className="w-16 h-px bg-[#777] mt-8" />

          </div>

          <div className="border-t border-[#d1d0ca]">

            {designServices.map((item) => (

              <div
                key={item.number}
                className="grid grid-cols-1 md:grid-cols-[100px_300px_1fr] gap-5 md:gap-8 py-9 md:py-12 border-b border-[#d1d0ca]"
              >

                {/* NUMBER */}
                <div>

                  <span className="font-serif text-[28px] md:text-[32px] text-[#b7b5ae]">
                    {item.number}
                  </span>

                </div>

                {/* TITLE */}
                <div>

                  <h3 className="font-serif text-[27px] md:text-[32px] leading-[1.15] text-[#454545]">
                    {item.title}
                  </h3>

                </div>

                {/* DESCRIPTION */}
                <div>

                  <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[620px]">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section className="bg-[#454545] text-white py-20 md:py-28 lg:py-32">

        <div className="max-w-[900px] mx-auto px-6 sm:px-8 text-center">

          <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-white/45 mb-6">
            Reteish Sharma Design
          </p>

          <h2 className="font-serif text-[42px] sm:text-[54px] md:text-[68px] leading-[1] font-normal">
            Design with
            <br />
            purpose.
          </h2>

          <p className="max-w-[620px] mx-auto mt-7 text-[14px] md:text-[15px] leading-[1.9] text-white/60">
            Thoughtful design is not only about how something looks.
            It is about how it feels, functions and is remembered.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-flex items-center justify-center border border-white/30 px-8 py-4 text-[10px] md:text-xs uppercase tracking-[0.18em] hover:bg-white hover:text-[#454545] transition-all duration-300"
          >
            Enquire About RSD
          </a>

        </div>

      </section>

    </main>
  );
};

export default RSD;