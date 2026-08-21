import React from "react";
import { Link } from "react-router-dom";

const Journey = () => {
  const desktopBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781071851/WhatsApp_Image_2026-06-08_at_18.14.25_cdhbnb.jpg";

  const mobileBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781071846/WhatsApp_Image_2026-06-08_at_19.18.04_okawa0.jpg";

  const verticals = [
    {
      title: "Zynna Curtains",
      link: "/curtains",
      desc: "Focuses on bespoke luxury curtains, blinds, and made-to-measure drapery solutions.",
    },
    {
      title: "Zynna Textiles",
      link: "/textiles",
      desc: "Powers our B2B network through premium fabrics, trims, and furnishing materials.",
    },
    {
      title: "Zynna Projects",
      link: "/projects",
      desc: "Delivers large-scale furnishing solutions for hospitality, institutional, and commercial spaces.",
    },
    {
      title: "Zynna Home",
      link: "/home",
      desc: "Brings premium home décor and soft furnishing solutions into everyday living.",
    },
    {
      title: "Zynna Affiliate",
      link: "/affiliate",
      desc: "Drives strategic partnerships, expansion, and stronger market reach.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white text-[#292929]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section
        className="
          relative
          w-full
          min-h-[72vh]
          sm:min-h-[76vh]
          overflow-hidden
          bg-[#f8f5ef]
        "
      >
        <picture className="absolute inset-0 block w-full h-full">
          <source
            media="(max-width:768px)"
            srcSet={mobileBanner}
          />

          <img
            src={desktopBanner}
            alt="Zynna Journey"
            className="
              block
              w-full
              h-full
              object-cover
              object-center
            "
          />
        </picture>

        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            w-full
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            pb-8
            sm:pb-10
            lg:pb-14
          "
        >
          <div className="w-full max-w-[1400px] mx-auto">
            <p
              className="
                uppercase
                tracking-[4px]
                text-[9px]
                sm:text-[10px]
                text-white/80
              "
            >
              Zynna Journey
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          STORY HEADING
      ========================================================= */}

      <section className="w-full bg-white border-b border-black/[0.08]">
        <div
          className="
            max-w-[1400px]
            mx-auto
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            py-20
            sm:py-24
            lg:py-32
          "
        >
          <div className="max-w-[1000px] mx-auto text-center">

            <p
              className="
                uppercase
                tracking-[0.28em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-6
              "
            >
              OUR STORY
            </p>

            <div className="w-14 h-px bg-[#6f232a] mx-auto mb-8" />

            <h1
              className="
                font-serif
                text-[38px]
                sm:text-[48px]
                md:text-[58px]
                lg:text-[68px]
                leading-[1.05]
                font-normal
                tracking-[-0.025em]
                text-[#6f232a]
              "
            >
              A Legacy of Craftsmanship &amp; Luxury
            </h1>

          </div>
        </div>
      </section>

      {/* =========================================================
          STORY CONTENT
      ========================================================= */}

      <section
        className="
          w-full
          bg-[#f8f5ef]
          border-b
          border-black/[0.08]
        "
      >
        <div
          className="
            max-w-[1400px]
            mx-auto
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            py-20
            sm:py-24
            lg:py-32
          "
        >
          <div
            className="
              max-w-[1000px]
              mx-auto
              grid
              grid-cols-1
              lg:grid-cols-12
              gap-10
              lg:gap-20
            "
          >

            {/* LEFT LABEL */}

            <div className="lg:col-span-3">
              <p
                className="
                  uppercase
                  tracking-[0.28em]
                  text-[10px]
                  sm:text-[11px]
                  text-[#6f232a]
                "
              >
                OUR STORY
              </p>

              <div className="w-12 h-px bg-[#6f232a] mt-5" />
            </div>

            {/* RIGHT CONTENT */}

            <div
              className="
                lg:col-span-9
                space-y-7
                md:space-y-8
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
              "
            >
              <p>
                Zynna was born from a passion for creating elegant, timeless, and
                luxurious living spaces through premium window treatments and
                home furnishings.
              </p>

              <p>
                With roots dating back to <strong>1970</strong>, the journey began
                with <strong>Deepak Furnishings</strong>, where decades of
                craftsmanship, quality, and customer trust built a strong
                foundation.
              </p>

              <p>
                Driven by a vision to bring customised, world-class drapery and
                furnishing solutions under one roof, Zynna evolved into a premium
                brand specialising in curtains, blinds, drapes, upholstery, and
                luxury furnishing solutions.
              </p>

              <p>
                Today, Zynna stands as a multi-dimensional furnishing ecosystem,
                built to serve both lifestyle and business needs through five
                specialised verticals that shape our identity and growth.
              </p>
            </div>

          </div>
        </div>
      </section>

       {/* =========================================================
          FIVE PILLARS OF ZYNNA
      ========================================================= */}

      <section
        className="
          w-full
          bg-white
          border-b
          border-black/[0.08]
        "
      >
        <div
          className="
            max-w-[1400px]
            mx-auto
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            py-20
            sm:py-24
            lg:py-32
          "
        >

          {/* SECTION HEADER */}

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-12
              gap-10
              lg:gap-20
              mb-14
              lg:mb-16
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
                Zynna Ecosystem
              </p>

              <div className="w-14 h-px bg-[#6f232a] mb-7" />

              <h2
                className="
                  font-serif
                  text-[36px]
                  sm:text-[44px]
                  md:text-[52px]
                  lg:text-[58px]
                  leading-[1.05]
                  font-normal
                  tracking-[-0.025em]
                  text-[#6f232a]
                "
              >
                The Five Pillars
                <br />
                of Zynna
              </h2>
            </div>

            {/* RIGHT INTRO */}

            <div
              className="
                lg:col-span-8
                lg:pt-2
                flex
                items-end
              "
            >
              <p
                className="
                  max-w-2xl
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                "
              >
                Today, Zynna stands as a multi-dimensional furnishing ecosystem,
                built to serve both lifestyle and business needs through five
                specialised verticals that shape our identity and growth.
              </p>
            </div>

          </div>

          {/* PILLARS GRID */}

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-3
              border-t
              border-l
              border-black/[0.10]
            "
          >
            {verticals.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="
                  group
                  block
                  bg-[#f8f5ef]
                  border-r
                  border-b
                  border-black/[0.10]
                  min-h-[250px]
                  sm:min-h-[270px]
                  lg:min-h-[300px]
                  transition-colors
                  duration-500
                  hover:bg-[#6f232a]
                "
              >
                <article
                  className="
                    h-full
                    p-7
                    sm:p-8
                    lg:p-10
                    flex
                    flex-col
                    justify-between
                  "
                >

                  {/* TOP */}

                  <div className="flex items-start justify-between">
                    <span
                      className="
                        uppercase
                        tracking-[0.2em]
                        text-[10px]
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
                        w-9
                        h-9
                        rounded-full
                        border
                        border-[#6f232a]/30
                        flex
                        items-center
                        justify-center
                        text-[#6f232a]
                        text-sm
                        transition-all
                        duration-500
                        group-hover:border-white/40
                        group-hover:text-white
                        group-hover:translate-x-1
                      "
                    >
                      →
                    </span>
                  </div>

                  {/* CONTENT */}

                  <div className="mt-12">
                    <h3
                      className="
                        font-serif
                        text-[25px]
                        sm:text-[27px]
                        lg:text-[30px]
                        leading-[1.15]
                        font-normal
                        text-[#6f232a]
                        mb-5
                        group-hover:text-white
                        transition-colors
                        duration-300
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        text-[14px]
                        sm:text-[15px]
                        leading-[1.85]
                        text-[#555]
                        max-w-[380px]
                        group-hover:text-white/80
                        transition-colors
                        duration-300
                      "
                    >
                      {item.desc}
                    </p>
                  </div>

                </article>
              </Link>
            ))}
          </div>

        </div>
      </section>

        {/* =========================================================
          BRAND STATEMENT
      ========================================================= */}

      <section
        className="
          w-full
          bg-[#f8f5ef]
          border-b
          border-black/[0.08]
        "
      >
        <div
          className="
            max-w-[1400px]
            mx-auto
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            py-20
            sm:py-24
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
                Zynna
              </p>

              <div className="w-14 h-px bg-[#6f232a] mb-7" />

              <h2
                className="
                  font-serif
                  text-[36px]
                  sm:text-[44px]
                  md:text-[52px]
                  lg:text-[58px]
                  font-normal
                  leading-[1.05]
                  tracking-[-0.025em]
                  text-[#6f232a]
                "
              >
                More Than A
                <br />
                Furnishing Brand
              </h2>
            </div>

            {/* RIGHT */}

            <div className="lg:col-span-8 lg:pt-2">
              <div
                className="
                  max-w-3xl
                  space-y-7
                  md:space-y-8
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                "
              >
                <p>
                  Together, these five verticals make Zynna more than a furnishing
                  brand.
                </p>

                <p>
                  They create a trusted ecosystem built on heritage,
                  craftsmanship, innovation, and growth, shaping premium
                  furnishing experiences across homes, businesses, and industries.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

   

    </main>
  );
};

export default Journey;