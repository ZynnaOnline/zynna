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
    <main className="w-full overflow-hidden bg-white text-[#1a1a1a]">
      {/* =========================================================
          HERO BANNER
      ========================================================= */}
      <section
        className="
    relative
    w-full
    min-h-[68vh]
    sm:min-h-[72vh]
    overflow-hidden
    bg-[#f8f5ef]
  "
      >
        <div className="absolute inset-0 h-full w-full">
          {banners.map((item, index) => (
            <div key={index} className="absolute inset-0 h-full w-full">
              <picture className="block h-full w-full">
                <source media="(max-width: 768px)" srcSet={item.mobileImage} />

                <img
                  src={item.desktopImage}
                  alt="Zynna Home"
                  className="
              h-full
              w-full
              object-cover
              object-center
            "
                />
              </picture>

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/60" />

              {/* TEXT */}
              <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center sm:px-10">
                <div className="max-w-[850px]">
                  <p className="mb-4 text-[10px] font-medium uppercase tracking-[4px] text-white/70 sm:text-xs">
                    Zynna
                  </p>

                  <h2 className="font-serif text-[38px] leading-[1.05] text-white sm:text-[52px] lg:text-[68px]">
                    Thoughtfully Designed.
                    <br />
                    Beautifully Considered.
                  </h2>

                  <p className="mx-auto mt-6 max-w-[680px] text-[14px] leading-7 text-white/75 sm:text-[16px]">
                    Thoughtfully considered curtain and furnishing solutions for
                    commercial, hospitality, educational and institutional
                    spaces.
                  </p>
                </div>
              </div>
            </div>
          ))}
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
            {/* =====================================================
                LEFT
            ===================================================== */}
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
                Zynna Home
              </p>

              <div
                className="
                w-16
                h-[1px]
                bg-[#6f232a]
                mb-7
              "
              />

              <h1
                className="
                font-serif
                text-[38px]
                sm:text-[46px]
                md:text-[54px]
                lg:text-[62px]
                font-light
                leading-[1.02]
                tracking-[-0.03em]
                text-[#6f232a]
              "
              >
                Zynna Home
              </h1>
            </div>

            {/* =====================================================
                RIGHT
            ===================================================== */}
            <div className="lg:col-span-8 lg:pt-1">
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
                Zynna Home represents Zynna’s expansion into the broader home
                lifestyle segment, offering a curated range of bed and bath
                linens, décor pieces, and refined home accessories.
              </p>

              <p
                className="
                mt-7
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
                max-w-[780px]
              "
              >
                Designed to complement modern living, the brand operates through
                retail showrooms, e-commerce platforms, and select lifestyle
                boutiques, enabling Zynna to extend its design philosophy and
                capture a larger share of the contemporary home experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          THE STORIES WE TELL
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
            {/* =====================================================
                LEFT
            ===================================================== */}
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
                The Stories We Tell
              </p>

              <div
                className="
                w-16
                h-[1px]
                bg-[#6f232a]
                mb-7
              "
              />

              <h2
                className="
                font-serif
                text-[34px]
                sm:text-[42px]
                md:text-[50px]
                font-light
                leading-[1.08]
                tracking-[-0.02em]
                text-[#6f232a]
                mb-6
              "
              >
                The Stories We Tell
              </h2>

              <p
                className="
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
                text-[#555]
                max-w-md
              "
              >
                Each collection is inspired by environments, moods, and ways of
                living.
              </p>
            </div>

            {/* =====================================================
                RIGHT — STORIES
            ===================================================== */}
            <div className="lg:col-span-8">
              <div
                className="
                grid
                grid-cols-1
                sm:grid-cols-3
                border-t
                border-l
                border-[#ddd4cd]
              "
              >
                {/* =================================================
                    THREAD STORIES
                ================================================= */}
                <div
                  className="
                  border-r
                  border-b
                  border-[#ddd4cd]
                  bg-white
                  p-7
                  sm:p-6
                  md:p-7
                  lg:p-8
                  min-h-[300px]
                  flex
                  flex-col
                "
                >
                  <div
                    className="
                    flex
                    items-center
                    justify-between
                    mb-8
                  "
                  >
                    <span
                      className="
                      uppercase
                      tracking-[0.22em]
                      text-[9px]
                      text-[#999]
                    "
                    >
                      01
                    </span>

                    <span
                      className="
                      w-8
                      h-[1px]
                      bg-[#6f232a]
                    "
                    />
                  </div>

                  <div
                    className="
                    h-20
                    flex
                    items-center
                    justify-center
                    border-b
                    border-[#e5ddd7]
                    mb-7
                  "
                  >
                    <img
                      src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074611/Thread_Stories_black_logo_xox24s.png"
                      alt="Thread Stories"
                      className="
                        h-14
                        md:h-16
                        max-w-[85%]
                        object-contain
                      "
                    />
                  </div>

                  <p
                    className="
                    text-[14px]
                    md:text-[15px]
                    text-[#555]
                    leading-[1.9]
                  "
                  >
                    Coordinated rooms created with embroidery.
                    <br />
                    <br />
                    Pick the curtains, pair them with cushions and runners, and
                    create beautiful rooms in a jiffy.
                  </p>
                </div>

                {/* =================================================
                    MAISON STORIES
                ================================================= */}
                <div
                  className="
                  border-r
                  border-b
                  border-[#ddd4cd]
                  bg-white
                  p-7
                  sm:p-6
                  md:p-7
                  lg:p-8
                  min-h-[300px]
                  flex
                  flex-col
                "
                >
                  <div
                    className="
                    flex
                    items-center
                    justify-between
                    mb-8
                  "
                  >
                    <span
                      className="
                      uppercase
                      tracking-[0.22em]
                      text-[9px]
                      text-[#999]
                    "
                    >
                      02
                    </span>

                    <span
                      className="
                      w-8
                      h-[1px]
                      bg-[#6f232a]
                    "
                    />
                  </div>

                  <div
                    className="
                    h-20
                    flex
                    items-center
                    justify-center
                    border-b
                    border-[#e5ddd7]
                    mb-7
                  "
                  >
                    <img
                      src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Maison_Stories_black_logo_kbtelg.png"
                      alt="Maison Stories"
                      className="
                        h-14
                        md:h-16
                        max-w-[85%]
                        object-contain
                      "
                    />
                  </div>

                  <p
                    className="
                    text-[14px]
                    md:text-[15px]
                    text-[#555]
                    leading-[1.9]
                  "
                  >
                    A coordinated collection of bed linen with matching
                    cushions, runners, and gifts !!
                  </p>
                </div>

                {/* =================================================
                    PRINT STORIES
                ================================================= */}
                <div
                  className="
                  border-r
                  border-b
                  border-[#ddd4cd]
                  bg-white
                  p-7
                  sm:p-6
                  md:p-7
                  lg:p-8
                  min-h-[300px]
                  flex
                  flex-col
                "
                >
                  <div
                    className="
                    flex
                    items-center
                    justify-between
                    mb-8
                  "
                  >
                    <span
                      className="
                      uppercase
                      tracking-[0.22em]
                      text-[9px]
                      text-[#999]
                    "
                    >
                      03
                    </span>

                    <span
                      className="
                      w-8
                      h-[1px]
                      bg-[#6f232a]
                    "
                    />
                  </div>

                  <div
                    className="
                    h-20
                    flex
                    items-center
                    justify-center
                    border-b
                    border-[#e5ddd7]
                    mb-7
                  "
                  >
                    <img
                      src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png"
                      alt="Print Stories"
                      className="
                        h-14
                        md:h-16
                        max-w-[85%]
                        object-contain
                      "
                    />
                  </div>

                  <p
                    className="
                    text-[14px]
                    md:text-[15px]
                    text-[#555]
                    leading-[1.9]
                  "
                  >
                    Printed ensembles !!
                    <br />
                    <br />
                    Pick your drapes, match a cushion, add a table runner, and
                    even pair it with wallpaper to create your designer den.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          GLOBAL AVAILABILITY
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
                Global Availability
              </p>

              <div
                className="
                w-16
                h-[1px]
                bg-[#6f232a]
                mb-7
              "
              />

              <h2
                className="
                font-serif
                text-[34px]
                sm:text-[42px]
                md:text-[50px]
                lg:text-[56px]
                font-light
                leading-[1.05]
                tracking-[-0.02em]
                text-[#6f232a]
              "
              >
                Global Availability
              </h2>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8 lg:pt-1">
              <p
                className="
                max-w-[780px]
                text-[15px]
                sm:text-[16px]
                md:text-[17px]
                leading-[1.9]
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
      </section>

      {/* =========================================================
          CLOSING SECTION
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
          py-16
          sm:py-20
          md:py-24
          lg:py-28
        "
        >
          <div
            className="
            border-t
            border-[#ddd4cd]
            pt-12
            md:pt-16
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
              {/* LABEL */}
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
                  Zynna Home
                </p>

                <div
                  className="
                  w-16
                  h-[1px]
                  bg-[#6f232a]
                "
                />
              </div>

              {/* CONTENT */}
              <div className="md:col-span-8">
                <h2
                  className="
                  font-serif
                  text-[32px]
                  sm:text-[40px]
                  md:text-[50px]
                  lg:text-[58px]
                  font-light
                  leading-[1.08]
                  tracking-[-0.025em]
                  text-[#6f232a]
                "
                >
                  Designed for modern living.
                </h2>

                <p
                  className="
                  mt-7
                  text-[15px]
                  sm:text-[16px]
                  md:text-[17px]
                  leading-[1.9]
                  text-[#555]
                  max-w-[760px]
                "
                >
                  Zynna Homes collections are available worldwide through select
                  premium showrooms, furniture stores, and design studios
                  aligned with our design values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BOTTOM SPACING
      ========================================================= */}
      <section className="w-full bg-white h-8 md:h-12" />
    </main>
  );
};

export default Home;
