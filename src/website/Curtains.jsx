import React, { useEffect, useState } from "react";



const clientTypes = [
  {
    title: "Hospitality & Corporate",
    text: "We partner with hotels, offices, and commercial spaces, delivering durable, high-performance window solutions that balance functionality with refined aesthetics.",
  },
  {
    title: "Design Fraternity & Patrons",
    text: "We collaborate with architects, interior designers, and private patrons, offering bespoke solutions executed with precision while respecting the creative vision.",
  },
];

const banners = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273879/zynna_curtain_1_tbqasg.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/curtain_m_size_dvwv7i.png",

  }
];

const Curtains = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="w-full h-[80vh] sm:h-[65vh] md:h-[70vh] lg:h-[85vh] overflow-hidden bg-black">
        <div className="w-full h-full relative">
          {banners.map((item, index) => (
            <picture key={index}>
              <source
                media="(max-width: 768px)"
                srcSet={item.mobileImage}
              />
              <img
                src={item.desktopImage}
                alt="Affiliate Banner"
                className="w-full h-full object-cover"
              />
            </picture>
          ))}
        </div>
      </section>

      <section className="w-full bg-white text-black">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-16 md:py-20 lg:py-24">
          {/* Top Intro */}
          <div className="border-b border-neutral-200 pb-12 md:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4">


                <h1 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-tight">
                  Zynna Curtains
                </h1>
              </div>

              <div className="lg:col-span-8">
                <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                  Zynna Curtains is the flagship retail and design arm of the Zynna
                  ecosystem, representing the brand’s couture approach to luxury
                  window solutions. It specialises in bespoke drapery, motorised
                  systems, and finely crafted window treatments tailored for premium
                  residences.
                </p>

                <p className="mt-6 text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                  More than a retail offering, Zynna Curtains functions as a
                  design-led studio, bridging aesthetics with technical precision.
                  Led by NID alumnus Reteish Sharma, the brand works closely with
                  architects and interior designers as a trusted creative partner,
                  managing the entire journey from site measurements and concept
                  development to mood boards and seamless final installation.
                </p>
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="py-14 md:py-20 border-b border-neutral-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-4">

                <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.7rem] leading-tight">
                  Our Philosophy – Bespoke Luxury
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-10">
                <div className="border-l border-neutral-300 pl-5 sm:pl-6">
                  <h3 className="text-lg sm:text-xl font-medium mb-3">
                    Bespoke Luxury
                  </h3>
                  <p className="text-[15px] sm:text-base leading-8 text-neutral-700">
                    At Zynna, luxury is a tailored experience. Every space is
                    unique, and each solution is custom-designed with careful
                    attention to architecture, lifestyle, materials, and
                    proportions, ensuring timeless elegance over trends.
                  </p>
                </div>

                <div className="border-l border-neutral-300 pl-5 sm:pl-6">
                  <h3 className="text-lg sm:text-xl font-medium mb-3">
                    Value-Driven Design
                  </h3>
                  <p className="text-[15px] sm:text-base leading-8 text-neutral-700">
                    Our approach is built on clarity and trust. We guide clients
                    through informed design decisions by explaining materials,
                    craftsmanship, and long-term value, aligning aesthetics with
                    functionality, durability, and transparent budgeting.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clients */}
          <div className="py-14 md:py-20 border-b border-neutral-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-4">

                <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.7rem] leading-tight mb-5">
                  Our Clients
                </h2>
                <p className="text-[15px] sm:text-base leading-8 text-neutral-700">
                  Zynna Window Dressings works with a discerning clientele who
                  value quality, craftsmanship, and reliability.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {clientTypes.map((item, index) => (
                  <div
                    key={index}
                    className="border border-neutral-200 rounded-none p-6 sm:p-8 hover:border-neutral-300 transition"
                  >
                    <h3 className="text-lg sm:text-xl font-medium mb-4">
                      {item.title}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-8 text-neutral-700">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="pt-14 md:pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-4">

                <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.7rem] leading-tight mb-5">
                  Our Process
                </h2>
            
              </div>
         
             
            </div>
                <p className="text-[15px] sm:text-base ">
                  Design Consultation → Quotation → Measurement → Construction →
                  Installation
                </p>
          </div>
       
          <div >
            <img
              src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1779085678/WhatsApp_Image_2026-05-15_at_17.06.20_jyvkju.jpg"
              alt="Our Process"
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
         

          ––
        </div>

        {/* PROCESS SECTION text */}
        <div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-15 px-14 md:px-20 lg:px-35">

            {/* STEP 1 */}
            <div>
              <h3 className="text-xl font-medium mb-4">
                Design Consultation
              </h3>

              <p className="text-[15px] leading-7 text-neutral-700">
                A personalised discussion to understand your style, space, and functional needs, guided by our design experts.
              </p>
            </div>

            {/* STEP 2 */}
            <div>
              <h3 className="text-xl font-medium mb-4">
                Quotation
              </h3>

              <p className="text-[15px] leading-7 text-neutral-700">
                Clear and detailed pricing outlining specifications and costs, ensuring complete transparency.
              </p>
            </div>

            {/* STEP 3 */}
            <div>
              <h3 className="text-xl font-medium mb-4">
                Measurement
              </h3>


              <p className="text-[15px] leading-7 text-neutral-700">
                Precise on-site measurements to guarantee a perfect fit and flawless execution.
              </p>
            </div>

            {/* STEP 4 */}
            <div>
              <h3 className="text-xl font-medium mb-4">
                Construction
              </h3>

              <p className="text-[15px] leading-7 text-neutral-700">
                Expertly crafted by skilled artisans using premium materials and meticulous detailing..
              </p>
            </div>

            {/* STEP 5 */}
            <div>
              <h3 className="text-xl font-medium mb-4">
                Installation
              </h3>

              <p className="text-[15px] leading-7 text-neutral-700">
                Professional installation ensures seamless functionality and a refined final finish.
              </p>
            </div>



          </div>


          <p className="mt-10 text-[15px] sm:text-base leading-8 text-neutral-700">
            Each step is handled with precision to ensure flawless execution.
          </p>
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
    </>
  );
};

export default Curtains;