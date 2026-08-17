import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const internationalBrands = [
  {
    country: "Italy",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782128602/WhatsApp_Image_2026-06-11_at_13.58.23_lhguog.jpg",
  },
  {
    country: "France",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089281/WhatsApp_Image_2026-05-26_at_17.01.54_g9qclk.jpg",
  },
  {
    country: "Hungary",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286501/1_ecwt02.jpg",
  },
  {
    country: "USA",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286501/2_nqzerl.jpg",
  },
  {
    country: "Poland",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/3_mmynr0.jpg",
  },
  {
    country: "Italy",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286506/11_d6zyy0.jpg",
  },
  {
    country: "France",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089280/WhatsApp_Image_2026-05-26_at_15.20.40_ndqvwm.jpg",
  },
  {
    country: "Greece",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/5_nlx6wc.jpg",
  },
  {
    country: "Japan",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/4_thy5ff.jpg",
  },
];

const homegrownBrands = [
  {
    name: "RUMI ZARA",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/6_ujwbrq.jpg",
  },
  {
    name: "PALLETS",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286506/10_xajh3q.jpg",
  },
  {
    name: "LINEN LIBRARY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286503/7_djhrwo.jpg",
  },
  {
    name: "THRED STORY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074611/Thread_Stories_black_logo_xox24s.png",
  },
  {
    name: "PRINT STORY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png",
  },
  {
    name: "MAISON STORY",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Maison_Stories_black_logo_kbtelg.png",
  },
  {
    name: "CHRISTIANO TESSUTI",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286505/8_khrgxw.jpg",
  },
  {
    name: "AZNAR",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286506/9_v2mo5h.jpg",
  },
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
      {/* HERO */}
      <section className="w-full h-[62vh] sm:h-[68vh] md:h-[78vh] lg:h-[90vh] overflow-hidden bg-[#454545]">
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

      {/* MAIN CONTENT */}
      <section className="w-full bg-[#faf9f5] text-[#454545]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 sm:py-20 md:py-24 lg:py-28">

          {/* INTRO */}
          <div className="border-b border-[#d1d0ca] pb-14 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">

              <div className="lg:col-span-4">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#777] mb-5">
                  Zynna Textiles
                </p>

                <h1 className="font-serif text-[2.5rem] sm:text-[3rem] md:text-[3.6rem] lg:text-[4rem] font-normal leading-[1] tracking-[-0.02em] text-[#454545]">
                  Zynna Textiles
                </h1>

                <div className="w-16 h-px bg-[#777] mt-8" />
              </div>

              <div className="lg:col-span-8">
                <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-[#606060] max-w-3xl">
                  Zynna Textile is the wholesale and distribution backbone of the
                  Zynna ecosystem, powering its strong presence across the Indian
                  market. As the brand’s B2B engine, it focuses on delivering
                  exclusive imported fabrics alongside thoughtfully developed
                  in-house collections. With a wide distribution network spanning
                  multi-brand outlets and boutique stores across India, Zynna
                  Textile ensures consistent access to premium materials and
                  design-forward collections.
                </p>

                <p className="mt-6 text-[15px] sm:text-base md:text-[17px] leading-8 text-[#606060] max-w-3xl">
                  Backed by direct global sourcing capabilities, it offers
                  international aesthetics at competitive wholesale pricing,
                  enabling retail partners to elevate their offerings and deliver
                  a truly world-class experience to their customers.
                </p>
              </div>

            </div>
          </div>
                    {/* INTERNATIONAL BRANDS */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="mb-12 md:mb-14">

              <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-5">
                International Brands
              </p>

              <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] md:text-[3.5rem] font-normal leading-[1.05] text-[#454545]">
                International Brands
              </h2>

              <div className="w-16 h-px bg-[#777] mt-7" />

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#c9c8c2]">

              {internationalBrands.map((brand, index) => (
                <div
                  key={index}
                  className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] min-h-[180px] sm:min-h-[200px] md:min-h-[220px] p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center text-center hover:bg-[#f2f0e9] transition-colors duration-300"
                >

                  <div className="w-full h-20 sm:h-24 flex items-center justify-center mb-5">

                    <img
                      src={brand.logo}
                      alt={brand.country}
                      className="max-w-[85%] max-h-full object-contain transition-transform duration-500 hover:scale-105"
                    />

                  </div>

                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#777]">
                    {brand.country}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* HOMEGROWN BRANDS */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="mb-12 md:mb-14">

              <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-5">
                Homegrown Brands
              </p>

              <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] md:text-[3.5rem] font-normal leading-[1.05] text-[#454545]">
                Homegrown Brands
              </h2>

              <div className="w-16 h-px bg-[#777] mt-7" />

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#c9c8c2]">

              {homegrownBrands.map((brand, index) => (
                <div
                  key={index}
                  className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] min-h-[180px] sm:min-h-[200px] md:min-h-[220px] p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center text-center hover:bg-[#f2f0e9] transition-colors duration-300"
                >

                  <div className="w-full h-20 sm:h-24 flex items-center justify-center mb-5">

                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-w-[85%] max-h-full object-contain transition-transform duration-500 hover:scale-105"
                    />

                  </div>

                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#777]">
                    {brand.name}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* PARTNER NETWORK */}
          <div className="py-16 md:py-20">

            <div className="grid grid-cols-1 md:grid-cols-12 border-t border-l border-[#c9c8c2]">

              <div className="md:col-span-5 border-r border-b border-[#c9c8c2] bg-[#f5f3ed] p-8 sm:p-10 md:p-12 lg:p-14 min-h-[300px] flex flex-col justify-center">

                <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-6">
                  Zynna Textiles
                </p>

                <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] md:text-[3.4rem] font-normal leading-[1.05] text-[#454545]">
                  A Strong
                  <br />
                  B2B Network
                </h2>

                <div className="w-14 h-px bg-[#777] mt-8" />

              </div>

              <div className="md:col-span-7 border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-8 sm:p-10 md:p-12 lg:p-14 flex items-center">

                <p className="text-[15px] md:text-base leading-8 text-[#606060] max-w-2xl">
                  With a wide distribution network spanning multi-brand outlets
                  and boutique stores across India, Zynna Textile ensures
                  consistent access to premium materials and design-forward
                  collections.
                </p>

              </div>

            </div>

          </div>
                    {/* TEXTILE COLLECTION */}
          <div className="py-16 md:py-20 border-t border-[#d1d0ca]">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">

              {/* LEFT */}
              <div className="lg:col-span-4">

                <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-5">
                  Zynna Textile
                </p>

                <h2 className="font-serif text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem] font-normal leading-[1.05] text-[#454545]">
                  Premium
                  <br />
                  Textile Collections
                </h2>

                <div className="w-16 h-px bg-[#777] mt-8" />

              </div>

              {/* RIGHT */}
              <div className="lg:col-span-8">

                <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-[#606060] max-w-3xl">
                  Zynna Textile brings together exclusive imported fabrics
                  alongside thoughtfully developed in-house collections,
                  creating a refined textile offering for the Indian market.
                </p>

                <p className="mt-7 text-[15px] sm:text-base md:text-[17px] leading-8 text-[#606060] max-w-3xl">
                  Backed by direct global sourcing capabilities, it offers
                  international aesthetics at competitive wholesale pricing,
                  enabling retail partners to elevate their offerings and
                  deliver a truly world-class experience to their customers.
                </p>

              </div>

            </div>

          </div>

          {/* DISTRIBUTION */}
          <div className="py-16 md:py-20 border-t border-[#d1d0ca]">

            <div className="grid grid-cols-1 md:grid-cols-2 border-l border-t border-[#c9c8c2]">

              <div className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-8 sm:p-10 md:p-12 lg:p-14">

                <p className="text-[10px] uppercase tracking-[0.25em] text-[#777] mb-6">
                  Distribution
                </p>

                <h3 className="font-serif text-[2rem] sm:text-[2.4rem] md:text-[3rem] font-normal leading-[1.08] text-[#454545]">
                  Across India
                </h3>

                <div className="w-14 h-px bg-[#777] mt-8" />

              </div>

              <div className="border-r border-b border-[#c9c8c2] bg-[#f5f3ed] p-8 sm:p-10 md:p-12 lg:p-14">

                <p className="text-[15px] md:text-base leading-8 text-[#606060]">
                  With a wide distribution network spanning multi-brand outlets
                  and boutique stores across India, Zynna Textile ensures
                  consistent access to premium materials and design-forward
                  collections.
                </p>

              </div>

            </div>

          </div>

          {/* GLOBAL SOURCING */}
          <div className="py-16 md:py-20 border-t border-[#d1d0ca]">

            <div className="max-w-4xl mx-auto text-center">

              <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-6">
                Global Sourcing
              </p>

              <h2 className="font-serif text-[2.3rem] sm:text-[2.8rem] md:text-[3.8rem] font-normal leading-[1.05] text-[#454545]">
                International Aesthetics
              </h2>

              <div className="w-16 h-px bg-[#777] mx-auto mt-8 mb-9" />

              <p className="text-[15px] md:text-base leading-8 text-[#606060] max-w-3xl mx-auto">
                Backed by direct global sourcing capabilities, it offers
                international aesthetics at competitive wholesale pricing,
                enabling retail partners to elevate their offerings and deliver
                a truly world-class experience to their customers.
              </p>

            </div>

          </div>

          {/* BROCHURE AREA */}
          <div className="py-16 md:py-20 border-t border-[#d1d0ca]">

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

              <div>

                <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-5">
                  Explore
                </p>

                <h2 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] font-normal text-[#454545]">
                  Discover Our Textile Collection
                </h2>

              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-[#555] text-[#454545] hover:bg-[#454545] hover:text-white px-7 py-4 text-[10px] uppercase tracking-[0.18em] transition-all duration-300 whitespace-nowrap"
              >
                Contact Us
              </Link>

            </div>

          </div>
                    {/* END OF TEXTILES CONTENT */}
          <div className="pt-10 md:pt-14">
            <div className="border-t border-[#d1d0ca]" />
          </div>

        </div>
      </section>

      {/* BROCHURE DOWNLOAD */}
      <section className="bg-[#faf9f5] px-5 sm:px-8 md:px-12 lg:px-16 pb-14 md:pb-20">
        <div className="max-w-[1380px] mx-auto flex justify-center">

          <a
            href="/pdf/New Zynna Brochure 2.pdf"
            download
            className="inline-flex items-center gap-3 bg-[#454545] hover:bg-[#5a5955] text-white px-7 py-4 rounded-none text-[10px] uppercase tracking-[0.18em] transition duration-300"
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