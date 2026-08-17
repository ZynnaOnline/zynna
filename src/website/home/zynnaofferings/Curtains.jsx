import React, { useEffect } from "react";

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
  },
];

const Curtains = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white text-[#1a1a1a] overflow-hidden">

      {/* HERO BANNER */}
      <section className="w-full bg-black">
        <picture className="block w-full">
          <source
            media="(max-width: 768px)"
            srcSet={banners[0].mobileImage}
          />

          <img
            src={banners[0].desktopImage}
            alt="Zynna Curtains"
            className="
              w-full
              h-[68vh]
              sm:h-[70vh]
              md:h-[78vh]
              lg:h-[92vh]
              object-cover
            "
          />
        </picture>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 md:py-28 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* LEFT */}
            <div className="lg:col-span-4">
              <p className="
                uppercase
                tracking-[0.28em]
                text-[11px]
                text-[#6f232a]
                mb-5
              ">
                Zynna Curtains
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7"></div>

              <h1 className="
                text-[38px]
                sm:text-[46px]
                md:text-[54px]
                lg:text-[62px]
                font-light
                leading-[1.02]
                tracking-[-0.03em]
                text-[#6f232a]
              ">
                Zynna
                <br />
                Curtains
              </h1>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8 lg:pt-2">

              <p className="
                text-[16px]
                sm:text-[17px]
                md:text-[18px]
                leading-[1.9]
                text-[#444]
                max-w-4xl
              ">
                Zynna Curtains is the flagship retail and design arm of the Zynna
                ecosystem, representing the brand’s couture approach to luxury
                window solutions. It specialises in bespoke drapery, motorised
                systems, and finely crafted window treatments tailored for premium
                residences.
              </p>

              <p className="
                mt-7
                text-[16px]
                sm:text-[17px]
                md:text-[18px]
                leading-[1.9]
                text-[#444]
                max-w-4xl
              ">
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
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-[#faf8f6] py-20 md:py-28 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* LEFT */}
            <div className="lg:col-span-4">

              <p className="
                uppercase
                tracking-[0.28em]
                text-[11px]
                text-[#6f232a]
                mb-5
              ">
                Our Philosophy
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7"></div>

              <h2 className="
                text-[34px]
                sm:text-[42px]
                md:text-[50px]
                font-light
                leading-[1.08]
                text-[#6f232a]
              ">
                Our Philosophy
                <br />
                – Bespoke Luxury
              </h2>

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8 space-y-10">

              <div className="
                bg-white
                border
                border-[#eadfd9]
                p-7
                sm:p-9
                md:p-11
              ">
                <p className="
                  text-[11px]
                  uppercase
                  tracking-[0.24em]
                  text-[#8b7d76]
                  mb-5
                ">
                  01
                </p>

                <h3 className="
                  text-[24px]
                  md:text-[28px]
                  font-light
                  text-[#6f232a]
                  mb-5
                ">
                  Bespoke Luxury
                </h3>

                <p className="
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                ">
                  At Zynna, luxury is a tailored experience. Every space is
                  unique, and each solution is custom-designed with careful
                  attention to architecture, lifestyle, materials, and
                  proportions, ensuring timeless elegance over trends.
                </p>
              </div>

              <div className="
                bg-white
                border
                border-[#eadfd9]
                p-7
                sm:p-9
                md:p-11
              ">
                <p className="
                  text-[11px]
                  uppercase
                  tracking-[0.24em]
                  text-[#8b7d76]
                  mb-5
                ">
                  02
                </p>

                <h3 className="
                  text-[24px]
                  md:text-[28px]
                  font-light
                  text-[#6f232a]
                  mb-5
                ">
                  Value-Driven Design
                </h3>

                <p className="
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                ">
                  Our approach is built on clarity and trust. We guide clients
                  through informed design decisions by explaining materials,
                  craftsmanship, and long-term value, aligning aesthetics with
                  functionality, durability, and transparent budgeting.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
            {/* CLIENTS */}
      <section className="py-20 md:py-28 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* LEFT */}
            <div className="lg:col-span-4">

              <p className="
                uppercase
                tracking-[0.28em]
                text-[11px]
                text-[#6f232a]
                mb-5
              ">
                Our Clients
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7"></div>

              <h2 className="
                text-[36px]
                sm:text-[44px]
                md:text-[50px]
                font-light
                leading-[1.08]
                text-[#6f232a]
                mb-6
              ">
                Our Clients
              </h2>

              <p className="
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
                max-w-md
              ">
                Zynna Window Dressings works with a discerning clientele who
                value quality, craftsmanship, and reliability.
              </p>

            </div>

            {/* RIGHT */}
            <div className="
              lg:col-span-8
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
              md:gap-8
            ">

              {clientTypes.map((item, index) => (
                <div
                  key={index}
                  className="
                    group
                    border
                    border-[#e8dfd9]
                    bg-[#faf8f6]
                    p-7
                    sm:p-9
                    md:p-10
                    transition-all
                    duration-500
                    hover:bg-[#6f232a]
                    hover:border-[#6f232a]
                  "
                >

                  <div className="
                    flex
                    items-center
                    justify-between
                    mb-8
                  ">
                    <span className="
                      text-[11px]
                      uppercase
                      tracking-[0.24em]
                      text-[#8b7d76]
                      group-hover:text-white/60
                    ">
                      0{index + 1}
                    </span>

                    <span className="
                      w-8
                      h-[1px]
                      bg-[#6f232a]
                      group-hover:bg-white/50
                      transition
                    " />
                  </div>

                  <h3 className="
                    text-[22px]
                    sm:text-[25px]
                    md:text-[27px]
                    font-light
                    leading-tight
                    text-[#6f232a]
                    group-hover:text-white
                    mb-5
                    transition
                  ">
                    {item.title}
                  </h3>

                  <p className="
                    text-[15px]
                    sm:text-[16px]
                    leading-[1.9]
                    text-[#555]
                    group-hover:text-white/80
                    transition
                  ">
                    {item.text}
                  </p>

                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* PROCESS INTRO */}
      <section className="bg-[#faf8f6] py-20 md:py-28 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <div className="
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-12
            lg:gap-20
            items-start
          ">

            <div className="lg:col-span-4">

              <p className="
                uppercase
                tracking-[0.28em]
                text-[11px]
                text-[#6f232a]
                mb-5
              ">
                Our Process
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7"></div>

              <h2 className="
                text-[36px]
                sm:text-[44px]
                md:text-[52px]
                font-light
                leading-[1.05]
                text-[#6f232a]
              ">
                Our Process
              </h2>

            </div>

            <div className="lg:col-span-8">

              <div className="
                overflow-hidden
                border
                border-[#e6ddd7]
                bg-white
              ">
                <img
                  src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1779085678/WhatsApp_Image_2026-05-15_at_17.06.20_jyvkju.jpg"
                  alt="Our Process"
                  className="
                    w-full
                    h-auto
                    object-cover
                    transition-transform
                    duration-700
                    hover:scale-[1.02]
                  "
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-8
            lg:gap-6
          ">

            {/* STEP 1 */}
            <div className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            ">
              <p className="
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              ">
                01
              </p>

              <h3 className="
                text-[21px]
                md:text-[23px]
                font-light
                text-[#6f232a]
                mb-5
              ">
                Design Consultation
              </h3>

              <p className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              ">
                A personalised discussion to understand your style, space, and functional needs, guided by our design experts.
              </p>
            </div>

            {/* STEP 2 */}
            <div className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            ">
              <p className="
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              ">
                02
              </p>

              <h3 className="
                text-[21px]
                md:text-[23px]
                font-light
                text-[#6f232a]
                mb-5
              ">
                Quotation
              </h3>

              <p className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              ">
                Clear and detailed pricing outlining specifications and costs, ensuring complete transparency.
              </p>
            </div>

            {/* STEP 3 */}
            <div className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            ">
              <p className="
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              ">
                03
              </p>

              <h3 className="
                text-[21px]
                md:text-[23px]
                font-light
                text-[#6f232a]
                mb-5
              ">
                Measurement
              </h3>

              <p className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              ">
                Precise on-site measurements to guarantee a perfect fit and flawless execution.
              </p>
            </div>

            {/* STEP 4 */}
            <div className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            ">
              <p className="
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              ">
                04
              </p>

              <h3 className="
                text-[21px]
                md:text-[23px]
                font-light
                text-[#6f232a]
                mb-5
              ">
                Construction
              </h3>

              <p className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              ">
                Expertly crafted by skilled artisans using premium materials and meticulous detailing..
              </p>
            </div>

            {/* STEP 5 */}
            <div className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            ">
              <p className="
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              ">
                05
              </p>

              <h3 className="
                text-[21px]
                md:text-[23px]
                font-light
                text-[#6f232a]
                mb-5
              ">
                Installation
              </h3>

              <p className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              ">
                Professional installation ensures seamless functionality and a refined final finish.
              </p>
            </div>

          </div>
        </div>
      </section>
            {/* CLOSING SECTION */}
      <section className="bg-[#faf8f6] py-20 md:py-28 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <div className="border-t border-[#e2d8d1] pt-14 md:pt-20">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">

              {/* LABEL */}
              <div className="md:col-span-4">
                <p className="
                  uppercase
                  tracking-[0.28em]
                  text-[11px]
                  text-[#6f232a]
                  mb-5
                ">
                  Zynna Curtains
                </p>

                <div className="w-16 h-[1px] bg-[#6f232a]"></div>
              </div>

              {/* CONTENT */}
              <div className="md:col-span-8">

                <h2 className="
                  text-[30px]
                  sm:text-[38px]
                  md:text-[48px]
                  lg:text-[54px]
                  font-light
                  leading-[1.08]
                  tracking-[-0.02em]
                  text-[#6f232a]
                  mb-7
                ">
                  Crafted with precision.
                  <br />
                  Designed for living.
                </h2>

                <p className="
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                  max-w-3xl
                ">
                  Zynna Curtains brings together design, craftsmanship and
                  technical expertise to create refined window treatments
                  tailored to every space.
                </p>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BROCHURE CTA */}
      <section className="bg-white py-14 md:py-20">
        <div className="
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-12
          lg:px-16
        ">

          <div className="
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-8
            border
            border-[#e6ddd7]
            bg-[#faf8f6]
            px-7
            sm:px-10
            md:px-14
            py-10
            md:py-12
          ">

            <div className="text-center md:text-left">

              <p className="
                uppercase
                tracking-[0.24em]
                text-[11px]
                text-[#6f232a]
                mb-3
              ">
                Discover More
              </p>

              <h3 className="
                text-[25px]
                sm:text-[30px]
                md:text-[34px]
                font-light
                text-[#6f232a]
              ">
                Explore the Zynna Brochure
              </h3>

            </div>

            <a
              href="/pdf/New Zynna Brochure 2.pdf"
              download
              className="
                inline-flex
                items-center
                justify-center
                gap-3
                bg-[#6f232a]
                hover:bg-[#832a32]
                text-white
                px-8
                py-4
                rounded-full
                text-sm
                tracking-wide
                transition-all
                duration-300
                shadow-lg
                whitespace-nowrap
              "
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

        </div>
      </section>

      {/* MOBILE FRIENDLY SPACING */}
      <section className="bg-white h-8 md:h-12">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="hidden md:block">
            <span className="sr-only">
              Zynna Curtains luxury window dressing solutions
            </span>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Curtains;