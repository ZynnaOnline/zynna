import React from "react";

const ArtAndCraft = () => {
  return (
    <section className="w-full bg-white text-black py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        {/* HEADING */}
        <div className="border-b border-black/10 pb-8 md:pb-10">
          <p className="text-[11px] md:text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">
            Zynna
          </p>

          <h1 className="text-3xl md:text-5xl font-serif font-normal leading-tight">
            Art & Craft
          </h1>
        </div>

        {/* INTRO */}
        <div className="pt-10 md:pt-14 pb-14 md:pb-20">
          <p className="text-[15px] md:text-lg text-gray-700 max-w-3xl leading-7 md:leading-8">
            At Zynna, every curtain is crafted as a functional work of art, blending elegance with precision.
            Through thoughtful fabric selection, perfect fall, and expert craftsmanship, we create bespoke curtains that feel timeless and refined.
          </p>
        </div>

        {/* CONTENT BLOCKS */}
        <div className="space-y-14 md:space-y-20">
          {/* CONTENT BLOCK 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start border-t border-black/10 pt-10 md:pt-12">
            <div className="md:col-span-4">
              <h2 className="text-xl md:text-2xl font-serif leading-snug">
                Draperies as Art
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="text-[15px] md:text-base text-gray-700 leading-7 md:leading-8 max-w-3xl">
                Every drapery at Zynna is conceived as a design statement. From the
                way fabric falls to how it frames light and architecture, our
                approach balances aesthetics with function. Texture, colour,
                layering, and finishing are curated meticulously to ensure each
                piece feels refined, intentional, and timeless.
              </p>
            </div>
          </div>

          {/* CONTENT BLOCK 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start border-t border-black/10 pt-10 md:pt-12">
            <div className="md:col-span-4">
              <h2 className="text-xl md:text-2xl font-serif leading-snug">
                Craftsmanship & Detail
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="text-[15px] md:text-base text-gray-700 leading-7 md:leading-8 max-w-3xl">
                Our skilled artisans bring decades of experience to every project,
                transforming premium fabrics into expertly tailored curtains and
                blinds. Precision stitching, structured linings, handcrafted
                finishes, and carefully selected hardware come together to create
                window dressings that are as durable as they are elegant.
              </p>
            </div>
          </div>

          {/* CONTENT BLOCK 3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start border-t border-black/10 pt-10 md:pt-12">
            <div className="md:col-span-4">
              <h2 className="text-xl md:text-2xl font-serif leading-snug">
                Where Function Meets Design
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="text-[15px] md:text-base text-gray-700 leading-7 md:leading-8 max-w-3xl">
                Beyond beauty, our draperies are designed to perform. Light control,
                privacy, insulation, and acoustics are seamlessly integrated into
                every design. Whether for a residence, hospitality space, or
                corporate environment, our solutions enhance both comfort and
                visual harmony.
              </p>
            </div>
          </div>
        </div>

        {/* CLOSING STATEMENT */}
        <div className="border-t border-black/10 mt-14 md:mt-20 pt-10 md:pt-12 max-w-4xl">
          <p className="text-base md:text-xl text-gray-800 leading-7 md:leading-9 font-light">
            At Zynna, Art and Craft come together to create window dressings that
            do more than complete a space—they define it.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ArtAndCraft;