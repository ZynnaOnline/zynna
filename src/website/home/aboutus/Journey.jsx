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
    <main className="bg-[#faf9f5] text-[#4b4b4b]">

      {/* Hero Banner */}
      <section className="w-full border-b border-[#d8d6d0]">
        <picture>
          <source media="(max-width:768px)" srcSet={mobileBanner} />

          <img
            src={desktopBanner}
            alt="Zynna Journey"
            className="w-full h-[58vh] sm:h-[68vh] md:h-[82vh] object-cover block"
          />
        </picture>
      </section>

      {/* Heading */}
      <section className="border-b border-[#cfcfc9] bg-[#faf9f5]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">

            <p className="text-[11px] md:text-xs tracking-[0.28em] uppercase text-[#666] mb-7">
              OUR STORY
            </p>

            <h1 className="font-serif text-[38px] sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.08] font-normal text-[#454545]">
              A Legacy of Craftsmanship &amp; Luxury
            </h1>

            <div className="w-16 h-px bg-[#777] mx-auto mt-9" />

          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="bg-[#faf9f5] border-b border-[#d2d1cb]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 md:px-16 py-16 md:py-24">

          <div className="max-w-4xl mx-auto space-y-7 md:space-y-8 text-[15px] md:text-base leading-7 md:leading-8 text-[#5e5e5e]">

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
      </section>

      {/* Five Verticals */}
      <section className="bg-[#f5f3ed] border-b border-[#cfcfc9]">

        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-28">

          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#454545] leading-tight">
              The Five Pillars of Zynna
            </h2>

            <div className="w-16 h-px bg-[#777] mx-auto mt-7" />

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#c9c8c2]">

            {verticals.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="group block border-r border-b border-[#c9c8c2] bg-[#faf9f5] min-h-[250px] md:min-h-[285px] transition-colors duration-300 hover:bg-[#efede6]"
              >
                <article className="h-full p-7 sm:p-9 md:p-10 flex flex-col">

                  <div className="flex items-start justify-between gap-4 mb-12">

                    <span className="text-xs tracking-[0.18em] text-[#777]">
                      0{index + 1}
                    </span>

                    <span className="text-xl text-[#666] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>

                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-normal text-[#454545] mb-5">
                    {item.title}
                  </h3>

                  <p className="text-sm md:text-[15px] leading-6 md:leading-7 text-[#666] max-w-md">
                    {item.desc}
                  </p>

                </article>
              </Link>
            ))}

          </div>
        </div>
      </section>
            {/* Brand Statement */}
      <section className="bg-[#faf9f5] border-b border-[#cfcfc9]">

        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-32">

          <div className="max-w-4xl mx-auto text-center">

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#454545] leading-tight mb-12">
              More Than A Furnishing Brand
            </h2>

            <div className="space-y-7 md:space-y-8 text-[15px] md:text-base leading-7 md:leading-8 text-[#5e5e5e]">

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
      </section>

      {/* Closing */}
      <section className="bg-[#f5f3ed]">

        <div className="min-h-[55vh] md:min-h-[65vh] flex items-center justify-center px-6 py-24 md:py-32">

          <div className="text-center">

            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[92px] font-normal text-[#454545] leading-[0.95]">
              Think Curtains.
            </h2>

            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[92px] font-normal text-[#454545] leading-[0.95] mt-3 md:mt-5">
              Think Zynna.
            </h2>

            <div className="w-16 h-px bg-[#777] mx-auto mt-10" />

          </div>
        </div>
      </section>

    </main>
  );
};

export default Journey;