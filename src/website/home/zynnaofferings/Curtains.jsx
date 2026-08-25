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
      "https://res.cloudinary.com/pvxnpawn/image/upload/v1787552358/ChatGPT_Image_Aug_8_2026_12_12_19_PM.png",
    mobileImage:
      "https://res.cloudinary.com/pvxnpawn/image/upload/v1787552358/ChatGPT_Image_Aug_8_2026_12_12_19_PM.png",
  },
];

const Curtains = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full overflow-hidden bg-white text-[#1a1a1a]">
      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative w-full overflow-hidden bg-black">
        <picture className="block h-full w-full">
          <source media="(max-width: 768px)" srcSet={banners[0].mobileImage} />

          <img
            src={banners[0].desktopImage}
            alt="Zynna Curtains"
            className="
        block
        h-[62vh]
        min-h-[68vh]
        w-full
        object-cover
        object-center
      "
          />
        </picture>

        {/* BLACK OPACITY */}
        <div className="absolute inset-0 bg-black/55" />

        {/* TEXT CONTENT */}
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center sm:px-10">
          <div className="max-w-[900px]">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[4px] text-white/70 sm:text-xs">
              Zynna Curtains
            </p>
            <h1 className="font-serif text-[40px] leading-[1.05] text-white sm:text-[55px] lg:text-[72px]">
              Draped With
              <br />
              Timeless Elegance
            </h1>

            <p className="mx-auto mt-6 max-w-[680px] text-[14px] leading-7 text-white/75 sm:text-[16px]">
              Thoughtfully designed curtain solutions that frame every space
              with softness, sophistication, and effortless character.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRODUCTION
      ========================================================= */}
      <section className="w-full bg-white">
        <div
          className="
          w-full
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-10
          lg:px-16
          xl:px-20
          py-20
          sm:py-24
          md:py-28
          lg:py-32
        "
        >
          <div
            className="
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-12
            lg:gap-20
            items-start
          "
          >
            {/* LEFT */}
            <div className="lg:col-span-4">
              <p
                className="
                uppercase
                tracking-[0.28em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-5
              "
              >
                Zynna Curtains
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7" />

              <h1
                className="
                font-serif
                text-[40px]
                sm:text-[48px]
                md:text-[56px]
                lg:text-[62px]
                xl:text-[68px]
                font-light
                leading-[1.02]
                tracking-[-0.03em]
                text-[#6f232a]
              "
              >
                Zynna
                <br />
                Curtains
              </h1>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8 lg:pt-1">
              <p
                className="
                text-[16px]
                sm:text-[17px]
                md:text-[18px]
                leading-[1.9]
                text-[#444]
                max-w-[850px]
              "
              >
                Zynna Curtains is the flagship retail and design arm of the
                Zynna ecosystem, representing the brand’s couture approach to
                luxury window solutions. It specialises in bespoke drapery,
                motorised systems, and finely crafted window treatments tailored
                for premium residences.
              </p>

              <p
                className="
                mt-7
                text-[16px]
                sm:text-[17px]
                md:text-[18px]
                leading-[1.9]
                text-[#444]
                max-w-[850px]
              "
              >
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

      {/* =========================================================
          PHILOSOPHY
      ========================================================= */}
      <section className="w-full bg-[#f8f5ef] border-y border-[#e8dfd9]">
        <div
          className="
          w-full
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-10
          lg:px-16
          xl:px-20
          py-20
          sm:py-24
          md:py-28
          lg:py-32
        "
        >
          <div
            className="
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-12
            lg:gap-20
            items-start
          "
          >
            {/* LEFT */}
            <div className="lg:col-span-4">
              <p
                className="
                uppercase
                tracking-[0.28em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-5
              "
              >
                Our Philosophy
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7" />

              <h2
                className="
                font-serif
                text-[36px]
                sm:text-[44px]
                md:text-[50px]
                lg:text-[56px]
                font-light
                leading-[1.08]
                tracking-[-0.02em]
                text-[#6f232a]
              "
              >
                Our Philosophy
                <br />– Bespoke Luxury
              </h2>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8 space-y-6 lg:space-y-8">
              {/* CARD 01 */}
              <div
                className="
                bg-white
                border
                border-[#e5dbd5]
                p-7
                sm:p-9
                md:p-11
              "
              >
                <div className="flex items-center justify-between mb-7">
                  <p
                    className="
                    text-[10px]
                    uppercase
                    tracking-[0.24em]
                    text-[#8b7d76]
                  "
                  >
                    01
                  </p>

                  <div className="w-10 h-[1px] bg-[#6f232a]" />
                </div>

                <h3
                  className="
                  font-serif
                  text-[25px]
                  sm:text-[28px]
                  md:text-[30px]
                  font-light
                  text-[#6f232a]
                  mb-5
                "
                >
                  Bespoke Luxury
                </h3>

                <p
                  className="
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                  max-w-[800px]
                "
                >
                  At Zynna, luxury is a tailored experience. Every space is
                  unique, and each solution is custom-designed with careful
                  attention to architecture, lifestyle, materials, and
                  proportions, ensuring timeless elegance over trends.
                </p>
              </div>

              {/* CARD 02 */}
              <div
                className="
                bg-white
                border
                border-[#e5dbd5]
                p-7
                sm:p-9
                md:p-11
              "
              >
                <div className="flex items-center justify-between mb-7">
                  <p
                    className="
                    text-[10px]
                    uppercase
                    tracking-[0.24em]
                    text-[#8b7d76]
                  "
                  >
                    02
                  </p>

                  <div className="w-10 h-[1px] bg-[#6f232a]" />
                </div>

                <h3
                  className="
                  font-serif
                  text-[25px]
                  sm:text-[28px]
                  md:text-[30px]
                  font-light
                  text-[#6f232a]
                  mb-5
                "
                >
                  Value-Driven Design
                </h3>

                <p
                  className="
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                  max-w-[800px]
                "
                >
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

      {/* =========================================================
          CLIENTS
      ========================================================= */}
      <section className="w-full bg-white">
        <div
          className="
          w-full
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-10
          lg:px-16
          xl:px-20
          py-20
          sm:py-24
          md:py-28
          lg:py-32
        "
        >
          <div
            className="
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-12
            lg:gap-20
            items-start
          "
          >
            {/* LEFT */}
            <div className="lg:col-span-4">
              <p
                className="
                uppercase
                tracking-[0.28em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-5
              "
              >
                Our Clients
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7" />

              <h2
                className="
                font-serif
                text-[36px]
                sm:text-[44px]
                md:text-[50px]
                lg:text-[56px]
                font-light
                leading-[1.08]
                tracking-[-0.02em]
                text-[#6f232a]
                mb-6
              "
              >
                Our Clients
              </h2>

              <p
                className="
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
                max-w-[460px]
              "
              >
                Zynna Window Dressings works with a discerning clientele who
                value quality, craftsmanship, and reliability.
              </p>
            </div>

            {/* RIGHT */}
            <div
              className="
              lg:col-span-8
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
              sm:gap-6
              lg:gap-8
            "
            >
              {clientTypes.map((item, index) => (
                <div
                  key={index}
                  className="
                    group
                    min-h-[300px]
                    sm:min-h-[320px]
                    border
                    border-[#e5dbd5]
                   bg-[#f8f5ef]
                    p-7
                    sm:p-9
                    md:p-10
                    flex
                    flex-col
                    justify-between
                    transition-all
                    duration-500
                    
                  "
                >
                  {/* TOP */}
                  <div>
                    <div
                      className="
                      flex
                      items-center
                      justify-between
                      mb-10
                    "
                    >
                      <span
                        className="
                        text-[10px]
                        sm:text-[11px]
                        uppercase
                        tracking-[0.24em]
                        text-[#8b7d76]
                        group-hover:text-white/60
                        transition-colors
                        duration-300
                      "
                      >
                        0{index + 1}
                      </span>

                      <span
                        className="
                        block
                        w-10
                        h-[1px]
                        bg-[#f8f5ef]
                        transition-colors
                        duration-300
                      "
                      />
                    </div>

                    <h3
                      className="
                      font-serif
                      text-[23px]
                      sm:text-[25px]
                      md:text-[27px]
                      lg:text-[29px]
                      font-light
                      leading-[1.2]
                      text-[#6f232a]
                      mb-5
                      transition-colors
                      duration-300
                    "
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* DESCRIPTION */}
                  <p
                    className="
                    text-[15px]
                    sm:text-[16px]
                    leading-[1.9]
                    text-[#555]
                    transition-colors
                    duration-300
                  "
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PROCESS INTRO
      ========================================================= */}
      <section
        className="
        w-full
       bg-[#f8f5ef]
        border-y
        border-[#e8dfd9]
      "
      >
        <div
          className="
          w-full
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-10
          lg:px-16
          xl:px-20
          py-20
          sm:py-24
          md:py-28
          lg:py-32
        "
        >
          <div
            className="
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-12
            lg:gap-20
            items-start
          "
          >
            {/* LEFT */}
            <div className="lg:col-span-4">
              <p
                className="
                uppercase
                tracking-[0.28em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-5
              "
              >
                Our Process
              </p>

              <div className="w-16 h-[1px] bg-[#6f232a] mb-7" />

              <h2
                className="
                font-serif
                text-[36px]
                sm:text-[44px]
                md:text-[52px]
                lg:text-[58px]
                font-light
                leading-[1.05]
                tracking-[-0.02em]
                text-[#6f232a]
              "
              >
                Our Process
              </h2>
            </div>

            {/* RIGHT IMAGE */}
            <div className="lg:col-span-8">
              <div
                className="
                w-full
                overflow-hidden
                border
                border-[#e5dbd5]
                bg-white
              "
              >
                <img
                  src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1779085678/WhatsApp_Image_2026-05-15_at_17.06.20_jyvkju.jpg"
                  alt="Our Process"
                  className="
                    block
                    w-full
                    h-auto
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-[1.02]
                    hover:scale-[1.02]
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PROCESS STEPS
      ========================================================= */}
      <section className="w-full bg-white">
        <div
          className="
          w-full
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-10
          lg:px-16
          xl:px-20
          py-20
          sm:py-24
          md:py-28
        "
        >
          <div
            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-x-6
            lg:gap-x-7
            gap-y-12
            lg:gap-y-0
          "
          >
            {/* =====================================================
                STEP 01
            ===================================================== */}
            <div
              className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            "
            >
              <p
                className="
                text-[10px]
                sm:text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              "
              >
                01
              </p>

              <h3
                className="
                font-serif
                text-[22px]
                md:text-[24px]
                font-light
                leading-[1.2]
                text-[#6f232a]
                mb-5
              "
              >
                Design Consultation
              </h3>

              <p
                className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              "
              >
                A personalised discussion to understand your style, space, and
                functional needs, guided by our design experts.
              </p>
            </div>

            {/* =====================================================
                STEP 02
            ===================================================== */}
            <div
              className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            "
            >
              <p
                className="
                text-[10px]
                sm:text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              "
              >
                02
              </p>

              <h3
                className="
                font-serif
                text-[22px]
                md:text-[24px]
                font-light
                leading-[1.2]
                text-[#6f232a]
                mb-5
              "
              >
                Quotation
              </h3>

              <p
                className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              "
              >
                Clear and detailed pricing outlining specifications and costs,
                ensuring complete transparency.
              </p>
            </div>

            {/* =====================================================
                STEP 03
            ===================================================== */}
            <div
              className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            "
            >
              <p
                className="
                text-[10px]
                sm:text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              "
              >
                03
              </p>

              <h3
                className="
                font-serif
                text-[22px]
                md:text-[24px]
                font-light
                leading-[1.2]
                text-[#6f232a]
                mb-5
              "
              >
                Measurement
              </h3>

              <p
                className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              "
              >
                Precise on-site measurements to guarantee a perfect fit and
                flawless execution.
              </p>
            </div>

            {/* =====================================================
                STEP 04
            ===================================================== */}
            <div
              className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            "
            >
              <p
                className="
                text-[10px]
                sm:text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              "
              >
                04
              </p>

              <h3
                className="
                font-serif
                text-[22px]
                md:text-[24px]
                font-light
                leading-[1.2]
                text-[#6f232a]
                mb-5
              "
              >
                Construction
              </h3>

              <p
                className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              "
              >
                Expertly crafted by skilled artisans using premium materials and
                meticulous detailing..
              </p>
            </div>

            {/* =====================================================
                STEP 05
            ===================================================== */}
            <div
              className="
              border-t
              border-[#dcd2cb]
              pt-6
              group
            "
            >
              <p
                className="
                text-[10px]
                sm:text-[11px]
                uppercase
                tracking-[0.25em]
                text-[#8d8179]
                mb-6
              "
              >
                05
              </p>

              <h3
                className="
                font-serif
                text-[22px]
                md:text-[24px]
                font-light
                leading-[1.2]
                text-[#6f232a]
                mb-5
              "
              >
                Installation
              </h3>

              <p
                className="
                text-[15px]
                leading-[1.85]
                text-[#555]
              "
              >
                Professional installation ensures seamless functionality and a
                refined final finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CLOSING SECTION
      ========================================================= */}
      <section
        className="
        w-full
       bg-[#f8f5ef]
        border-t
        border-[#e8dfd9]
      "
      >
        <div
          className="
          w-full
          max-w-[1400px]
          mx-auto
          px-6
          sm:px-8
          md:px-10
          lg:px-16
          xl:px-20
          py-20
          sm:py-24
          md:py-28
          lg:py-32
        "
        >
          <div
            className="
            border-t
            border-[#e2d8d1]
            pt-12
            sm:pt-14
            md:pt-20
          "
          >
            <div
              className="
              grid
              grid-cols-1
              md:grid-cols-12
              gap-10
              md:gap-16
              items-start
            "
            >
              {/* =====================================================
                  LABEL
              ===================================================== */}
              <div className="md:col-span-4">
                <p
                  className="
                  uppercase
                  tracking-[0.28em]
                  text-[10px]
                  sm:text-[11px]
                  text-[#6f232a]
                  mb-5
                "
                >
                  Zynna Curtains
                </p>

                <div className="w-16 h-[1px] bg-[#6f232a]" />
              </div>

              {/* =====================================================
                  CONTENT
              ===================================================== */}
              <div className="md:col-span-8">
                <h2
                  className="
                  font-serif
                  text-[32px]
                  sm:text-[40px]
                  md:text-[48px]
                  lg:text-[56px]
                  font-light
                  leading-[1.08]
                  tracking-[-0.02em]
                  text-[#6f232a]
                  mb-7
                "
                >
                  Crafted with precision.
                  <br />
                  Designed for living.
                </h2>

                <p
                  className="
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                  max-w-[780px]
                "
                >
                  Zynna Curtains brings together design, craftsmanship and
                  technical expertise to create refined window treatments
                  tailored to every space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BOTTOM SPACING
      ========================================================= */}
      <section className="w-full bg-white h-8 sm:h-10 md:h-12">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          <span className="sr-only">
            Zynna Curtains luxury window dressing solutions
          </span>
        </div>
      </section>
    </main>
  );
};

export default Curtains;
