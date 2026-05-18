import React , { useEffect } from "react";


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
    <section className="bg-white text-[#1a1a1a] min-h-screen pt-24 md:pt-28 pb-20 md:pb-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
        {/* HERO */}
        <div className="border-b border-[#e7e1d8] pb-14 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-4">
                RSD
              </p>

              <h1 className="text-[36px] sm:text-[44px] md:text-[56px] font-light leading-[1.02] tracking-[-0.02em] mb-5">
                RSD
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[17px] md:text-[21px] font-light leading-[1.7] text-[#2b2b2b] max-w-md">
                Cosmetic Styling and detailing
              </p>
            </div>
          </div>
        </div>

        {/* DETAILS */}
        <div className="py-14 md:py-16 border-b border-[#e7e1d8]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            <div>
              <p className="uppercase tracking-[0.22em] text-[11px] text-[#7f7466] mb-4">
                About
              </p>
              <h2 className="text-[24px] md:text-[30px] font-light leading-[1.15] text-[#1f1f1f]">
                About RSD
              </h2>
            </div>

            <div>
              <p className="uppercase tracking-[0.22em] text-[11px] text-[#7f7466] mb-4">
                Scope
              </p>
              <h2 className="text-[24px] md:text-[30px] font-light leading-[1.15] text-[#1f1f1f]">
                Inclusions and exclusions
              </h2>
            </div>
          </div>
        </div>

        {/* JOURNEY */}
        <div className="py-14 md:py-16 border-b border-[#e7e1d8]">
          <div className="mb-10 md:mb-12">
            <p className="uppercase tracking-[0.12em] text-[41px] text-[#7f7466] mb-4">
              The Journey
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-[10px] top-0 bottom-0 w-px bg-[#ddd6cb] hidden md:block" />

            <div className="space-y-12 md:space-y-14">
              {journeySteps.map((step, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-[80px_220px_1fr] gap-4 md:gap-8 items-start relative"
                >
                  <div className="relative z-10 hidden md:flex items-center justify-start pt-1">
                    <span className="w-[21px] h-[21px] rounded-full border border-[#cfc6b9] bg-white" />
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#9a8f80] mb-3">
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="text-[22px] md:text-[26px] font-light leading-[1.2] text-[#1f1f1f]">
                      {step.title}
                    </h3>
                  </div>

                  <div className="md:pt-[28px]">
                    {step.description ? (
                      <p className="text-[15px] md:text-[16px] leading-[1.95] text-[#4b4b4b] max-w-[640px]">
                        {step.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

       
      </div>

        <div className="w-full flex justify-center mt-5">
          <a
            href="/pdf/New Zynna Brochure 2.pdf"
            download
            className="inline-flex items-center gap-3 bg-[#832a32] hover:bg-[#6f2229] text-white px-7 py-3 rounded-full text-sm tracking-wide transition duration-300 shadow-lg mb-10"
          >
            <span>Download Brochure</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-5 h-5"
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