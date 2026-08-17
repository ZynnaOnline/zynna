import React, { useEffect } from "react";

const journeySteps = [
  {
    title: "Quotation",
    description:
      "Following the consult, we provide a detailed quotation outlining the costs and specifications of your chosen designs. This transparent pricing ensures there are no surprises, just clarity and fairness in every quote.",
  },
  {
    title: "Measurement",
    description:
      "Precision is key, which is why our specialists meticulously measure your windows to guarantee a perfect fit. We consider every aspect of the window’s architecture to ensure the final product will be exactly as envisioned.",
  },
  {
    title: "Concepts, Room Visuals and Drawings",
    description: "",
  },
  {
    title: "Construction",
    description: "",
  },
  {
    title: "Installation Supervision",
    description:
      "The final step in our process is the installation, handled by our professional team. They ensure your window treatments are installed seamlessly and function perfectly, transforming your space with elegance and style.",
  },
];

const RSD = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="min-h-screen bg-[#faf9f5] text-[#454545] pt-24 md:pt-28 pb-20 md:pb-24">

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

        {/* HERO */}
        <div className="border-b border-[#d1d0ca] pb-14 md:pb-20">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-end">

            {/* Hero Left */}
            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-5">
                RSD
              </p>

              <h1 className="font-serif text-[48px] sm:text-[58px] md:text-[72px] lg:text-[86px] font-normal leading-[0.95] tracking-[-0.025em] text-[#454545]">
                RSD
              </h1>

              <div className="w-16 h-px bg-[#777] mt-7" />

            </div>

            {/* Hero Right */}
            <div className="lg:col-span-5">

              <p className="font-serif text-[24px] sm:text-[27px] md:text-[31px] font-normal leading-[1.3] text-[#555] max-w-md">
                Cosmetic Styling and detailing
              </p>

            </div>

          </div>

        </div>

        {/* DETAILS */}
        <div className="py-14 md:py-20 border-b border-[#d1d0ca]">

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#c9c8c2]">

            {/* About */}
            <div className="border-r border-b border-[#c9c8c2] bg-[#f5f3ed] p-8 sm:p-10 md:p-12 min-h-[210px]">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-6">
                About
              </p>

              <h2 className="font-serif text-3xl md:text-4xl font-normal leading-[1.15] text-[#454545]">
                About RSD
              </h2>

              <div className="w-12 h-px bg-[#777] mt-7" />

            </div>

            {/* Scope */}
            <div className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-8 sm:p-10 md:p-12 min-h-[210px]">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-6">
                Scope
              </p>

              <h2 className="font-serif text-3xl md:text-4xl font-normal leading-[1.15] text-[#454545]">
                Inclusions and exclusions
              </h2>

              <div className="w-12 h-px bg-[#777] mt-7" />

            </div>

          </div>

        </div>

        {/* JOURNEY */}
        <div className="py-14 md:py-20 border-b border-[#d1d0ca]">

          <div className="mb-12 md:mb-16">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-5">
              The Journey
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-[#454545]">
              The Journey
            </h2>

            <div className="w-16 h-px bg-[#777] mt-7" />

          </div>

          <div className="relative">

            {/* Desktop Timeline */}
            <div className="absolute left-[10px] top-0 bottom-0 w-px bg-[#d1cec6] hidden md:block" />

            <div className="space-y-0">

              {journeySteps.map((step, index) => (
                <div
                  key={index}
                  className="relative grid grid-cols-1 md:grid-cols-[80px_280px_1fr] gap-5 md:gap-8 border-t border-[#d1d0ca] py-10 md:py-12"
                >

                  {/* Timeline Point */}
                  <div className="relative z-10 hidden md:flex items-start justify-start pt-1">
                    <span className="w-[21px] h-[21px] rounded-full border border-[#bcb8ae] bg-[#faf9f5] flex-shrink-0" />
                  </div>

                  {/* Step Heading */}
                  <div>

                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#888] mb-4">
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="font-serif text-2xl md:text-3xl font-normal leading-[1.2] text-[#454545]">
                      {step.title}
                    </h3>

                  </div>
                                    {/* Description */}
                  <div className="md:pt-[29px]">

                    {step.description ? (
                      <p className="text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[640px]">
                        {step.description}
                      </p>
                    ) : null}

                  </div>

                </div>
              ))}

            </div>
          </div>
        </div>

        {/* MOBILE JOURNEY DETAIL */}
        <div className="md:hidden py-12">

          <div className="border-t border-[#d1d0ca]">

            {journeySteps.map((step, index) => (
              <div
                key={index}
                className="border-b border-[#d1d0ca] py-8"
              >

                <div className="flex items-start gap-5">

                  <div className="flex-shrink-0">

                    <span className="text-[10px] tracking-[0.22em] text-[#888]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <div className="flex-1">

                    <h3 className="font-serif text-2xl font-normal leading-[1.2] text-[#454545] mb-5">
                      {step.title}
                    </h3>

                    {step.description ? (
                      <p className="text-[15px] leading-[1.9] text-[#606060]">
                        {step.description}
                      </p>
                    ) : null}

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* BROCHURE */}
      <div className="w-full flex justify-center px-6 mt-10 md:mt-14">

        <a
          href="/pdf/New Zynna Brochure 2.pdf"
          download
          className="group inline-flex items-center justify-center gap-4 border border-[#555] bg-transparent hover:bg-[#454545] text-[#454545] hover:text-white px-7 md:px-9 py-4 text-[10px] md:text-xs uppercase tracking-[0.17em] transition-all duration-300"
        >

          <span>Download Brochure</span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v12m0 0 4-4m-4 4-4-4m9 8H7"
            />
          </svg>

        </a>

      </div>

    </section>
  );
};

export default RSD;