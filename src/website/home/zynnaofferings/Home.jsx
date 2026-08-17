import React, { useEffect, useState } from "react";

const banners = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778502579/zynna_home.._kvwaka.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778502578/zynna_home_mobile_formate_vth8id.jpg",
  },
];

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO BANNER */}
      <section className="w-full h-[72vh] sm:h-[68vh] md:h-[78vh] lg:h-[94vh] overflow-hidden bg-[#e9e6dd]">
        <div className="w-full h-full relative">

          {banners.map((item, index) => (
            <picture
              key={index}
              className="block w-full h-full"
            >
              <source
                media="(max-width: 768px)"
                srcSet={item.mobileImage}
              />

              <img
                src={item.desktopImage}
                alt="Affiliate Banner"
                className="
                  w-full
                  h-full
                  object-cover
                  object-center
                "
              />
            </picture>
          ))}

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="w-full bg-[#f5f3ed] text-[#454545]">

        <div
          className="
            max-w-[1400px]
            mx-auto
            px-5
            sm:px-8
            md:px-12
            lg:px-16
            xl:px-20
            py-14
            sm:py-18
            md:py-24
            lg:py-28
          "
        >

          {/* INTRO */}
          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-12
              gap-10
              lg:gap-20
              border-b
              border-[#d1d0ca]
              pb-14
              md:pb-20
            "
          >

            {/* LEFT */}
            <div className="lg:col-span-4">

              <p
                className="
                  text-[10px]
                  sm:text-[11px]
                  uppercase
                  tracking-[0.28em]
                  text-[#777]
                  mb-5
                "
              >
                Zynna Home
              </p>

              <h1
                className="
                  font-serif
                  text-[2.5rem]
                  sm:text-[3rem]
                  md:text-[3.5rem]
                  lg:text-[4.2rem]
                  leading-[1]
                  tracking-[-0.03em]
                  font-normal
                  text-[#454545]
                "
              >
                Zynna Home
              </h1>

              <div className="w-12 h-px bg-[#777] mt-7" />

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8">

              <p
                className="
                  text-[15px]
                  sm:text-base
                  md:text-[17px]
                  leading-[1.95]
                  text-[#555]
                  max-w-3xl
                "
              >
                Zynna Home represents Zynna’s expansion into the broader home
                lifestyle segment, offering a curated range of bed and bath
                linens, décor pieces, and refined home accessories.
              </p>

              <p
                className="
                  mt-6
                  text-[15px]
                  sm:text-base
                  md:text-[17px]
                  leading-[1.95]
                  text-[#555]
                  max-w-3xl
                "
              >
                Designed to complement modern living, the brand operates through
                retail showrooms, e-commerce platforms, and select lifestyle
                boutiques, enabling Zynna to extend its design philosophy and
                capture a larger share of the contemporary home experience.
              </p>

            </div>

          </div>

          {/* THE STORIES WE TELL */}
          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-12
              gap-10
              lg:gap-20
              py-14
              md:py-20
              border-b
              border-[#d1d0ca]
            "
          >

            {/* LEFT */}
            <div className="lg:col-span-4">

              <p
                className="
                  text-[10px]
                  sm:text-[11px]
                  uppercase
                  tracking-[0.28em]
                  text-[#777]
                  mb-5
                "
              >
                The Stories We Tell
              </p>

              <h2
                className="
                  font-serif
                  text-[2rem]
                  sm:text-[2.4rem]
                  md:text-[3rem]
                  leading-[1.08]
                  font-normal
                  text-[#454545]
                  mb-6
                "
              >
                The Stories We Tell
              </h2>

              <p
                className="
                  text-[15px]
                  sm:text-base
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                  max-w-md
                "
              >
                Each collection is inspired by environments, moods, and ways of living.
              </p>

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8">

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-3
                  gap-12
                  md:gap-10
                "
              >

                {/* THREAD STORIES */}
                <div className="text-center px-2">

                  <div
                    className="
                      h-20
                      flex
                      items-center
                      justify-center
                      border-b
                      border-[#d1d0ca]
                      mb-6
                    "
                  >
                    <img
                      src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074611/Thread_Stories_black_logo_xox24s.png"
                      alt="Thread Stories"
                      className="h-14 md:h-16 max-w-full object-contain"
                    />
                  </div>

                  <p
                    className="
                      text-[14px]
                      md:text-[15px]
                      text-[#666]
                      leading-[1.9]
                      max-w-xs
                      mx-auto
                    "
                  >
                    Coordinated rooms created with embroidery.
                    <br />

                    Pick the curtains, pair them with cushions and runners, and create
                    beautiful rooms in a jiffy.
                  </p>

                </div>
                                {/* MAISON STORIES */}
                <div className="text-center px-2">

                  <div
                    className="
                      h-20
                      flex
                      items-center
                      justify-center
                      border-b
                      border-[#d1d0ca]
                      mb-6
                    "
                  >
                    <img
                      src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Maison_Stories_black_logo_kbtelg.png"
                      alt="Maison Stories"
                      className="
                        h-14
                        md:h-16
                        max-w-full
                        object-contain
                      "
                    />
                  </div>

                  <p
                    className="
                      text-[14px]
                      md:text-[15px]
                      text-[#666]
                      leading-[1.9]
                      max-w-xs
                      mx-auto
                    "
                  >
                    A coordinated collection of bed linen with matching
                    cushions, runners, and gifts !!
                  </p>

                </div>

                {/* PRINT STORIES */}
                <div className="text-center px-2">

                  <div
                    className="
                      h-20
                      flex
                      items-center
                      justify-center
                      border-b
                      border-[#d1d0ca]
                      mb-6
                    "
                  >
                    <img
                      src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png"
                      alt="Print Stories"
                      className="
                        h-14
                        md:h-16
                        max-w-full
                        object-contain
                      "
                    />
                  </div>

                  <p
                    className="
                      text-[14px]
                      md:text-[15px]
                      text-[#666]
                      leading-[1.9]
                      max-w-xs
                      mx-auto
                    "
                  >
                    Printed ensembles !!
                    <br />
                    Pick your drapes, match a cushion, add a table runner,
                    and even pair it with wallpaper to create your designer den.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* GLOBAL AVAILABILITY */}
          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-12
              gap-10
              lg:gap-20
              pt-14
              md:pt-20
            "
          >

            {/* LEFT */}
            <div className="lg:col-span-4">

              <p
                className="
                  text-[10px]
                  sm:text-[11px]
                  uppercase
                  tracking-[0.28em]
                  text-[#777]
                  mb-5
                "
              >
                Global Availability
              </p>

              <h2
                className="
                  font-serif
                  text-[2rem]
                  sm:text-[2.4rem]
                  md:text-[3rem]
                  leading-[1.08]
                  font-normal
                  text-[#454545]
                "
              >
                Global Availability
              </h2>

              <div className="w-12 h-px bg-[#777] mt-7" />

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8">

              <p
                className="
                  max-w-3xl
                  text-[15px]
                  sm:text-base
                  md:text-[17px]
                  leading-[1.95]
                  text-[#555]
                "
              >
                Zynna Homes collections are available worldwide through select
                premium showrooms, furniture stores, and design studios aligned
                with our design values.
              </p>

            </div>

          </div>

        </div>

        {/* BROCHURE */}
        <div
          className="
            border-t
            border-[#d1d0ca]
            px-5
            sm:px-8
            md:px-12
            lg:px-20
            py-12
            md:py-16
          "
        >

          <div
            className="
              max-w-[1400px]
              mx-auto
              flex
              flex-col
              sm:flex-row
              items-center
              justify-between
              gap-7
            "
          >

            <div className="text-center sm:text-left">

              <p
                className="
                  text-[10px]
                  sm:text-[11px]
                  uppercase
                  tracking-[0.28em]
                  text-[#777]
                  mb-3
                "
              >
                Zynna Home
              </p>

              <div className="w-10 h-px bg-[#777] mx-auto sm:mx-0" />

            </div>

            <a
              href="/pdf/New Zynna Brochure 2.pdf"
              download
              className="
                inline-flex
                items-center
                justify-center
                gap-3
                bg-[#832a32]
                hover:bg-[#6f2229]
                text-white
                px-7
                py-3.5
                rounded-full
                text-sm
                tracking-wide
                transition
                duration-300
                shadow-md
                w-full
                sm:w-auto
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
            {/* END OF HOME CONTENT */}

    </>
  );
};

export default Home;