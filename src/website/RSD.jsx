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
    RSD HERO BANNER
   ========================================================= */}
<section className="relative w-full min-h-[65vh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#f8f5ef]">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg')",
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/65" />

  {/* Banner Content */}
  <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center text-white">

    <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/65">
      Reteish Sharma Design
    </p>

    <h1 className="font-serif font-normal text-[58px] sm:text-[75px] md:text-[90px] lg:text-[110px] leading-[0.95] mt-5">
      RSD
    </h1>

  </div>

</section>


{/* =========================================================
    RSD INTRODUCTION
========================================================= */}
<section className="pt-16 md:pt-24 pb-16 md:pb-24">

  <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

      {/* LEFT */}
      <div className="lg:col-span-7">

        <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
          Reteish Sharma Design
        </p>

        <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[68px] lg:text-[78px] font-normal leading-[0.98] tracking-[-0.03em] text-[#454545]">
          Design with
          <br />
          intention and identity.
        </h2>

        <div className="w-16 h-px bg-[#777] mt-8" />

      </div>

      {/* RIGHT */}
      <div className="lg:col-span-5 lg:pt-8">

        <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
          A design-focused practice by Reteish Sharma, creating
          thoughtful spaces, visual identities and premium
          experiences through a combination of strategy,
          creativity and detail.
        </p>

        <p className="mt-6 text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
          Reteish Sharma brings together design thinking,
          premium positioning and practical experience to create
          work that is distinctive, considered and built with
          purpose.
        </p>

      </div>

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


    </main>
  );
};

export default RSD;