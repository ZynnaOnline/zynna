import React, { useEffect } from "react";
import { Link } from "react-router-dom";


const internationalBrands = [
  {

    country: "Italy",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782128602/WhatsApp_Image_2026-06-11_at_13.58.23_lhguog.jpg",
    link: "#",
  },
  {

    country: "France",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089281/WhatsApp_Image_2026-05-26_at_17.01.54_g9qclk.jpg",
    link: "#",
  },
  {
    name: "LASUNA",
    country: "Hungary",
    link: "https://www.lasuna.com"
  },
  {
    name: "FABRICUT",
    country: "USA",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781084388/WhatsApp_Image_2026-06-09_at_18.36.14_1_wu4mlm.jpg",
    link: "#",
  },
  {
    name: "PIK",
    country: "Poland",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089273/Pik_coll_logo_variant_jjczxz.png",
    link: "#",
  },
  {
    name: "DZ",
    country: "Italy",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089613/dz_logo_n18vfr.png",
    link: "#",
  },
  {
    name: "LINDER",
    country: "France",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089280/WhatsApp_Image_2026-05-26_at_15.20.40_ndqvwm.jpg",
    link: "#",
  },
  {
    name: "ANASSA",
    country: "Greece",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089273/WhatsApp_Image_2026-05-26_at_15.20.40_1_wpei0u.jpg",
    link: "#",
  },
  {
    name: "SARLAS",
    country: "Japan",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089273/WhatsApp_Image_2026-05-25_at_18.42.55_ytbp1t.jpg",
    link: "#",
  }
];

const homegrownBrands = [
  {
    name: "RUMI ZARA",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png",
    link: "#"
  },
  {
    name: "PALLETS",
    link: "#"
  },
  {
    name: "LINEN LIBRARY",
    link: "#"
  },
  {
    name: "THRED STORY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074611/Thread_Stories_black_logo_xox24s.png",
    link: "#"
  },
  {
    name: "PRINT STORY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png",
    link: "#"
  },
  {
    name: "MAISON STORY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Maison_Stories_black_logo_kbtelg.png",
    link: "#"
  },
  {
    name: "CHRISTIANO TESSUTI",
    link: "#"
  },
  {
    name: "AZNAR",
    link: "#"
  }
];


const banners = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777526095/WhatsApp_Image_2026-04-29_at_4.08.44_PM_gt4tlh.jpg",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/textile_m_size_ubonin.png",

  },
];



const Textiles = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (

    <>

      <section className="w-full h-[80vh] sm:h-[65vh] md:h-[70vh] lg:h-[95vh] overflow-hidden bg-black">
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
          {/* Intro */}
          <div className="border-b border-neutral-200 pb-14 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
                  Zynna Textiles
                </p>

                <h1 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.6rem] leading-[1.03] tracking-tight">
                  Zynna Textiles
                </h1>
              </div>

              <div className="lg:col-span-8">
                <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                  Zynna Textile is the wholesale and distribution backbone of the
                  Zynna ecosystem, powering its strong presence across the Indian
                  market. As the brand’s B2B engine, it focuses on delivering
                  exclusive imported fabrics alongside thoughtfully developed
                  in-house collections. With a wide distribution network spanning
                  multi-brand outlets and boutique stores across India, Zynna
                  Textile ensures consistent access to premium materials and
                  design-forward collections.
                </p>

                <p className="mt-6 text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                  Backed by direct global sourcing capabilities, it offers
                  international aesthetics at competitive wholesale pricing,
                  enabling retail partners to elevate their offerings and deliver
                  a truly world-class experience to their customers.
                </p>
              </div>
            </div>
          </div>

          {/* Brands at Zynna */}
          <div className="py-14 md:py-20 border-b border-neutral-200">
            <div className="text-center mb-14">
              <h2 className="font-serif text-[2rem] md:text-[3rem] text-neutral-900">
                Brands at Zynna
              </h2>
            </div>

            {/* International Brands */}
            <div className="mb-20">
              <h3 className="font-serif text-[1.6rem] md:text-[2rem] mb-4 text-neutral-900">
                International Editions
              </h3>

              <p className="text-neutral-700 leading-8 mb-10 max-w-4xl">
                Zynna Textiles represents some of the world's most respected textile
                houses, bringing global design heritage, innovation, and exceptional
                craftsmanship.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {internationalBrands.map((brand, index) => (
                  <a
                    key={index}
                    href={brand.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-neutral-200 rounded-xl p-6 text-center hover:shadow-md transition duration-300"
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-16 w-auto mx-auto mb-4 object-contain bg-[#6f232a] "
                    />

                    <h4 className="font-serif text-lg md:text-xl text-neutral-900">
                      {brand.name}
                    </h4>

                    <p className="text-sm text-neutral-500 mt-2">
                      {brand.country}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* Homegrown Brands */}
            <div>
              <h3 className="font-serif text-[1.6rem] md:text-[2rem] mb-4 text-neutral-900">
                Homegrown Editions
              </h3>

              <p className="text-neutral-700 leading-8 mb-10 max-w-4xl">
                Alongside international collections, Zynna proudly showcases
                thoughtfully developed homegrown brands that celebrate contemporary
                design, craftsmanship, and material excellence.
              </p>

             
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {homegrownBrands.map((brand, index) => (
                  <a
                    key={index}
                    href={brand.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-neutral-200 rounded-xl p-6 text-center hover:shadow-md transition duration-300"
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-16 w-auto mx-auto mb-4 object-contain"
                    />

                    <h4 className="font-serif text-lg md:text-xl text-neutral-900">
                      {brand.name}
                    </h4>

                    <p className="text-sm text-neutral-500 mt-2">
                      {brand.country}
                    </p>
                  </a>
                ))}
              </div>
              
            </div>

          </div>

          {/* Partner Section */}
          <div className="pt-14 md:pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
                  Partner With Zynna Textiles
                </p>

                <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight">
                  Partner With Zynna Textiles
                </h2>
              </div>

              <div className="lg:col-span-8">
                <div className="max-w-3xl">
                  <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                    Zynna Textiles offers opportunities to retail and represent our
                    brands worldwide.
                  </p>

                  <div className="mt-8 w-24 h-[1px] bg-neutral-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10">
        <div className="w-full flex bg-white justify-center mt-5">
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

export default Textiles;