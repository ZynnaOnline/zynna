import React from "react";

const foundationBlocks = [
  {
    title: "The Global Sourcing Hub",
    content:
      'Zynna maintains exclusive partnerships with iconic international "Editors" such as Thevenon and Linder Fabrics (France). This direct link to European mills, combined with high-margin sourcing from China and domestic mills, allows the brand to offer over 30,000 unique fabrics that are often unavailable elsewhere in the Indian market.',
  },
  {
    title: "The Central Manufacturing Unit (Factory)",
    content:
      'The "heart" of the ecosystem. Unlike many luxury retailers that outsource to local tailors, Zynna operates its own state-of-the-art stitching and finishing facility. This ensures "The Zynna Standard"—precision machine and hand-hemmed stitching, steam ironing, and immaculate detailing that protects the brand’s reputation across all verticals.',
  },
  {
    title: "The Logistics Engine",
    content:
      'As the business scales, it employs a Hybrid Supply Chain. It balances Zero-Stock (Air) for ultra-exclusive, order-on-cut fabrics to keep capital lean, while moving toward Smart-Stock (Sea) for high-volume collections to maximize margins and ensure immediate delivery for its growing network.',
  },
];

const Foundation = () => {
  return (
    <section className="w-full bg-white text-black pt-24 md:pt-32 pb-20 md:pb-28 px-5 sm:px-6 md:px-10 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        {/* HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start border-b border-[#e8e8e8] pb-14 md:pb-20">
          <div className="lg:col-span-7">
            <p className="uppercase tracking-[0.28em] text-[11px] sm:text-xs text-[#7b7b7b] mb-5">
              The Foundation
            </p>

            <h1 className="text-[34px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-light leading-[1.02] tracking-[-0.03em] mb-6">
              The Core Infrastructure
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.9] text-[#4a4a4a]">
              The Foundation reflects the operational strength behind the Zynna
              ecosystem, bringing together sourcing, manufacturing, and logistics
              with precision, scale, and long-term vision.
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="mt-16 md:mt-24">
          <div className="space-y-14 md:space-y-20">
            {foundationBlocks.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start"
              >
                <div className="lg:col-span-4">
                  <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-light leading-[1.18] tracking-[-0.02em]">
                    {item.title}
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.95] text-[#2a2a2a]">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* END SECTION */}
        <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-[#e5e5e5]">
          <h2 className="text-[28px] sm:text-[20px] md:text-[30px] lg:text-[48px] font-light leading-[1.14] tracking-[-0.02em] max-w-5xl">
            A foundation built to support craftsmanship, scale, and the evolving
            ambitions of the Zynna ecosystem.
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Foundation;