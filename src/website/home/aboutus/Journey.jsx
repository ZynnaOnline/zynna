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
    <div className="bg-white">
      {/* Hero Banner */}
      <section >
        <picture>
          <source media="(max-width:768px)" srcSet={mobileBanner} />
          <img
            src={desktopBanner}
            alt="Zynna Journey"
            className="w-full h-[60vh] md:h-[85vh] object-cover"
          />
        </picture>
      </section>

      {/* Heading */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 bg-white">
        <div className="text-center max-w-4xl mx-auto">
          <p className="uppercase tracking-[6px] text-sm text-[#6f232a] mb-4">
            OUR STORY
          </p>

          <h1 className="text-4xl md:text-6xl font-light text-[#6f232a] mb-8 leading-tight">
            A Legacy of Craftsmanship & Luxury
          </h1>

          <div className="w-24 h-[2px] bg-[#6f232a] mx-auto"></div>
        </div>
      </section>

      {/* Story Content */}
      <section className="max-w-5xl mx-auto px-6 md:px-10 pb-20 bg-white">
        <div className="space-y-8 text-gray-700 leading-8 text-base md:text-lg">
          <p>
            Zynna was born from a passion for creating elegant, timeless, and
            luxurious living spaces through premium window treatments and home
            furnishings.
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
      </section>

      {/* Five Verticals */}
      <section className="bg-white py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-light text-[#6f232a]">
              The Five Pillars of Zynna
            </h2>

            <div className="w-20 h-[2px] bg-[#6f232a] mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verticals.map((item, index) => (
              <Link key={index} to={item.link}>
                <div className="bg-white border border-gray-200 p-8 rounded-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                  <h3 className="text-2xl text-[#6f232a] mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-7">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-3xl md:text-5xl font-light text-[#6f232a] mb-10">
            More Than A Furnishing Brand
          </h2>

          <div className="space-y-8 text-gray-700 leading-8 text-base md:text-lg">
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
      </section>

      {/* Closing */}
      <section className="bg-white py-20 md:py-32">
        <div className="text-center px-6">
          <h2 className="text-5xl md:text-7xl font-light text-[#6f232a] mb-5">
            Think Curtains.
          </h2>

          <h2 className="text-5xl md:text-7xl font-light text-[#6f232a]">
            Think Zynna.
          </h2>
        </div>
      </section>
    </div>
  );
};

export default Journey;