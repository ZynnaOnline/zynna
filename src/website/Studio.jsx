import React from "react";

const Studio = () => {
  return (
    <section className="w-full bg-white text-black py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        {/* TOP LINE */}
        <div className="border-b border-black/10 pb-8 md:pb-10">
          <p className="text-[11px] md:text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">
            Zynna
          </p>

          <h1 className="text-3xl md:text-5xl font-serif font-normal leading-tight">
            Studio
          </h1>
        </div>

        {/* MAIN CONTENT */}
        <div className="pt-10 md:pt-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* LEFT SIDE */}
            <div className="md:col-span-4">
              <h2 className="text-xl md:text-2xl font-serif leading-snug max-w-sm">
                The Studio is the heart of Zynna’s creative process.
              </h2>
            </div>

            {/* RIGHT SIDE */}
            <div className="md:col-span-8">
              <p className="text-[15px] md:text-lg text-gray-700 leading-7 md:leading-8 max-w-3xl whitespace-pre-line">
                {` Located at the S-56/20, DLF Phase-III Gurgaon, India-122002, Zynna’s 20,000 sq. ft. experience and design centre is a collaborative environment where ideas take shape. Clients can experience fabrics in motion, explore materials, and develop design concepts alongside our experts.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Studio;