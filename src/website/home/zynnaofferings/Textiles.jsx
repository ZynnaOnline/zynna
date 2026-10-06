import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const internationalBrands = [
  {
    country: "Italy",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194977/WhatsApp_Image_2026-06-11_at_13.58.23_lhguog.jpg",
  },
  {
    country: "France",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194975/WhatsApp_Image_2026-05-26_at_17.01.54_g9qclk.jpg",
  },
  {
    country: "Hungary",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194974/1_ecwt02.jpg",
  },
  {
    country: "USA",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194975/2_nqzerl.jpg",
  },
  {
    country: "Poland",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194975/3_mmynr0.jpg",
  },
  {
    country: "Italy",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791196194/11_d6zyy0.jpg",
  },
  {
    country: "France",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194975/WhatsApp_Image_2026-05-26_at_15.20.40_ndqvwm.jpg",
  },
  {
    country: "Greece",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194974/5_nlx6wc.jpg",
  },
  {
    country: "Japan",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194974/4_thy5ff.jpg",
  },
  {
  country: "Textum",
  logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791268858/Gemini_Generated_Image_onhno4onhno4onhn.png",
  },
{
  country: "Reynaldo",
  logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791269223/Gemini_Generated_Image_fxxtmefxxtmefxxt.png",
},
];

const homegrownBrands = [
  {
    name: "RUMI ZARA",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194974/6_ujwbrq.jpg",
  },
  {
    name: "PALLETS",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791196297/10_xajh3q.jpg",
  },
  {
    name: "LINEN LIBRARY",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791196297/7_djhrwo.jpg",
  },
  {
    name: "THRED STORY",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194975/Thread_Stories_black_logo_xox24s.png",
  },
  {
    name: "PRINT STORY",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194974/Print_Stories_black_logo_chiw9s.png",
  },
  {
    name: "MAISON STORY",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791194974/Maison_Stories_black_logo_kbtelg.png",
  },
  {
    name: "CHRISTIANO TESSUTI",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791196194/8_khrgxw.jpg",
  },
  {
    name: "AZNAR",
    logo: "https://res.cloudinary.com/pvxnpawn/image/upload/v1791196194/9_v2mo5h.jpg",
  },
];

const banners = [
  {
    desktopImage:
      "https://res.cloudinary.com/pvxnpawn/image/upload/v1789019896/10.png",
    mobileImage:
      "https://res.cloudinary.com/pvxnpawn/image/upload/v1789019896/10.png",
  },
];

const Textiles = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main className="w-full overflow-hidden bg-white text-[#1a1a1a]">
        {/* =========================================================
          HERO
      ========================================================= */}

        <section className="relative w-full overflow-hidden bg-black">

          <picture className="block w-full h-[58vh] min-h-[430px] sm:h-[72vh] sm:min-h-[520px]">

            <source
              media="(max-width: 768px)"
              srcSet={banners[0].mobileImage}
            />

            <img
              src={banners[0].desktopImage}
              alt="Zynna Textiles"
              className="block w-full h-full object-cover object-center max-[768px]:object-[center_35%]"
            />

          </picture>

          {/* BLACK OPACITY */}
          <div className="absolute inset-0 bg-black/55" />

          {/* TEXT CONTENT */}
          <div className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center sm:px-10">

            <div className="w-full max-w-[900px]">

              <p className="mb-3 text-[9px] font-medium uppercase tracking-[3px] text-white/70 sm:mb-4 sm:text-xs sm:tracking-[4px]">
                Zynna Textiles
              </p>

              <h1 className="font-serif text-[34px] leading-[1.08] text-white sm:text-[55px] sm:leading-[1.05] lg:text-[72px]">
                Fabric That
                <br />
                Defines Spaces
              </h1>

              <p className="mx-auto mt-5 max-w-[680px] px-2 text-[12px] leading-6 text-white/75 sm:mt-6 sm:px-0 sm:text-[16px] sm:leading-7">
                Thoughtfully curated textile solutions that bring character,
                comfort, and refined elegance to every space.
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
                  Zynna Textiles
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
                  Textiles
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
                  Zynna Textile is the wholesale and distribution backbone of
                  the Zynna ecosystem, powering its strong presence across the
                  Indian market. As the brand’s B2B engine, it focuses on
                  delivering exclusive imported fabrics alongside thoughtfully
                  developed in-house collections. With a wide distribution
                  network spanning multi-brand outlets and boutique stores
                  across India, Zynna Textile ensures consistent access to
                  premium materials and design-forward collections.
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
                  Backed by direct global sourcing capabilities, it offers
                  international aesthetics at competitive wholesale pricing,
                  enabling retail partners to elevate their offerings and
                  deliver a truly world-class experience to their customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          INTERNATIONAL BRANDS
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
            {/* HEADER */}
            <div className="mb-12 sm:mb-14 lg:mb-16">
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
                International Brands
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
                International Brands
              </h2>
            </div>

            {/* BRAND GRID */}
            <div
              className="
            w-full
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
            border-t
            border-l
            border-[#ddd4cd]
          "
            >
              {internationalBrands.map((brand, index) => (
                <div
                  key={index}
                  className="
                  group
                  w-full
                  min-h-[175px]
                  sm:min-h-[200px]
                  md:min-h-[220px]
                  lg:min-h-[240px]
                  border-r
                  border-b
                  border-[#ddd4cd]
                  bg-white
                  p-5
                  sm:p-7
                  md:p-8
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                  transition-all
                  duration-500
                  
                "
                >
                  <div
                    className="
                  w-full
                  h-20
                  sm:h-24
                  md:h-28
                  flex
                  items-center
                  justify-center
                  mb-5
                "
                  >
                    <img
                      src={brand.logo}
                      alt={brand.country}
                      className="
                      max-w-[85%]
                      max-h-full
                      object-contain
                      transition-all
                      duration-500
                      group-hover:scale-105
                    "
                    />
                  </div>

                  <p
                    className="
                  text-[9px]
                  sm:text-[10px]
                  uppercase
                  tracking-[0.22em]
                  text-[#8b7d76]
                  group-hover:text-white/70
                  transition-colors
                  duration-300
                "
                  >
                    {brand.country}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
          HOMEGROWN BRANDS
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
            {/* HEADER */}
            <div className="mb-12 sm:mb-14 lg:mb-16">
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
                Homegrown Brands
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
                Homegrown Brands
              </h2>
            </div>

            {/* BRAND GRID */}
            <div
              className="
            w-full
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
            border-t
            border-l
            border-[#ddd4cd]
          "
            >
              {homegrownBrands.map((brand, index) => (
                <div
                  key={index}
                  className="
                  group
                  w-full
                  min-h-[175px]
                  sm:min-h-[200px]
                  md:min-h-[220px]
                  lg:min-h-[240px]
                  border-r
                  border-b
                  border-[#ddd4cd]
                  bg-white
                  p-5
                  sm:p-7
                  md:p-8
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                  transition-all
                  duration-500
                 
                "
                >
                  <div
                    className="
                  w-full
                  h-20
                  sm:h-24
                  md:h-28
                  flex
                  items-center
                  justify-center
                  mb-5
                "
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="
                      max-w-[85%]
                      max-h-full
                      object-contain
                      transition-all
                      duration-500
                      group-hover:scale-105
                    "
                    />
                  </div>

                  <p
                    className="
                  text-[9px]
                  sm:text-[10px]
                  uppercase
                  tracking-[0.18em]
                  text-[#8b7d76]
                  group-hover:text-white/70
                  transition-colors
                  duration-300
                "
                  >
                    {brand.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
          PARTNER NETWORK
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
            border-t
            border-l
            border-[#ddd4cd]
          "
            >
              {/* LEFT */}
              <div
                className="
              lg:col-span-5
              border-r
              border-b
              border-[#ddd4cd]
              bg-white
              p-8
              sm:p-10
              md:p-12
              lg:p-14
              min-h-[300px]
              sm:min-h-[340px]
              flex
              flex-col
              justify-center
            "
              >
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
                  Zynna Textiles
                </p>

                <div className="w-14 h-[1px] bg-[#6f232a] mb-7" />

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
                  A Strong
                  <br />
                  B2B Network
                </h2>
              </div>

              {/* RIGHT */}
              <div
                className="
              lg:col-span-7
              border-r
              border-b
              border-[#ddd4cd]
              bg-[#f8f5ef]
              p-8
              sm:p-10
              md:p-12
              lg:p-14
              min-h-[300px]
              sm:min-h-[340px]
              flex
              items-center
            "
              >
                <p
                  className="
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
                max-w-[700px]
              "
                >
                  With a wide distribution network spanning multi-brand outlets
                  and boutique stores across India, Zynna Textile ensures
                  consistent access to premium materials and design-forward
                  collections.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          TEXTILE COLLECTION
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
                  Zynna Textile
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
                  Premium
                  <br />
                  Textile Collections
                </h2>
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
                  Zynna Textile brings together exclusive imported fabrics
                  alongside thoughtfully developed in-house collections,
                  creating a refined textile offering for the Indian market.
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
                  Backed by direct global sourcing capabilities, it offers
                  international aesthetics at competitive wholesale pricing,
                  enabling retail partners to elevate their offerings and
                  deliver a truly world-class experience to their customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          DISTRIBUTION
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
            md:grid-cols-2
            border-t
            border-l
            border-[#ddd4cd]
          "
            >
              {/* LEFT */}
              <div
                className="
              border-r
              border-b
              border-[#ddd4cd]
              bg-white
              p-8
              sm:p-10
              md:p-12
              lg:p-14
              min-h-[280px]
              sm:min-h-[320px]
              flex
              flex-col
              justify-center
            "
              >
                <p
                  className="
                uppercase
                tracking-[0.25em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-6
              "
                >
                  Distribution
                </p>

                <div className="w-14 h-[1px] bg-[#6f232a] mb-7" />

                <h3
                  className="
                font-serif
                text-[34px]
                sm:text-[42px]
                md:text-[48px]
                lg:text-[54px]
                font-light
                leading-[1.08]
                tracking-[-0.02em]
                text-[#6f232a]
              "
                >
                  Across India
                </h3>
              </div>

              {/* RIGHT */}
              <div
                className="
              border-r
              border-b
              border-[#ddd4cd]
              bg-[#f8f5ef]
              p-8
              sm:p-10
              md:p-12
              lg:p-14
              min-h-[280px]
              sm:min-h-[320px]
              flex
              items-center
            "
              >
                <p
                  className="
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
                max-w-[650px]
              "
                >
                  With a wide distribution network spanning multi-brand outlets
                  and boutique stores across India, Zynna Textile ensures
                  consistent access to premium materials and design-forward
                  collections.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          GLOBAL SOURCING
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
            max-w-[900px]
            mx-auto
            text-center
          "
            >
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
                Global Sourcing
              </p>

              <div
                className="
              w-16
              h-[1px]
              bg-[#6f232a]
              mx-auto
              mb-8
            "
              />

              <h2
                className="
              font-serif
              text-[36px]
              sm:text-[44px]
              md:text-[54px]
              lg:text-[62px]
              font-light
              leading-[1.05]
              tracking-[-0.02em]
              text-[#6f232a]
            "
              >
                International Aesthetics
              </h2>

              <p
                className="
              mt-8
              text-[15px]
              sm:text-[16px]
              md:text-[17px]
              leading-[1.9]
              text-[#555]
              max-w-[780px]
              mx-auto
            "
              >
                Backed by direct global sourcing capabilities, it offers
                international aesthetics at competitive wholesale pricing,
                enabling retail partners to elevate their offerings and deliver
                a truly world-class experience to their customers.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Textiles;
