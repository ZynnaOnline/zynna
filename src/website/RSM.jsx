import React, { useEffect } from "react";

const masterclassBooks = [
  {
    image: "Book1.jpg",
    title: "Legacy Brand Foundations",
    description:
      "Learn the foundations of building a premium brand that is recognised, trusted and remembered.",
  },
  {
    image: "Book2.jpg",
    title: "Pricing for Premium Brands",
    description:
      "Understand how stronger positioning can help you communicate value and build a premium business.",
  },
  {
    image: "Book3.jpg",
    title: "Client Acquisition Mastery",
    description:
      "Explore practical approaches to attracting better clients and creating stronger business opportunities.",
  },
  {
    image: "Book4.jpg",
    title: "Scaling Without Sacrifice",
    description:
      "Build systems and processes that support growth while protecting quality, margins and control.",
  },
];

const learningPoints = [
  {
    number: "01",
    title: "Premium Positioning",
    description:
      "Understand how to position your business as a premium brand instead of competing only on projects, price or execution.",
  },
  {
    number: "02",
    title: "Brand Building",
    description:
      "Learn how to turn your experience, expertise and work into a brand that creates recognition and long-term value.",
  },
  {
    number: "03",
    title: "Client Acquisition",
    description:
      "Discover practical ways to attract better-fit clients and create stronger opportunities for your business.",
  },
  {
    number: "04",
    title: "Business Systems",
    description:
      "Build systems and processes that allow your business to grow with greater clarity, consistency and control.",
  },
  {
    number: "05",
    title: "Sustainable Growth",
    description:
      "Learn how to grow without compromising quality, reputation, margins or the long-term direction of your business.",
  },
];

const desktopBanner = "https://res.cloudinary.com/pvxnpawn/image/upload/v1789019896/RSM_Banner_pic.png";
const mobileBanner = "https://res.cloudinary.com/pvxnpawn/image/upload/v1789025639/Gemini_Generated_Image_o2dsmxo2dsmxo2ds.png";

const RSM = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#454545]">

      {/* =========================================================
    RSM HERO BANNER
     ========================================================= */}

      <section className="relative w-full min-h-[55vh] sm:min-h-[80vh] lg:min-h-[82vh] flex items-center justify-center overflow-hidden">

        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 768px)" srcSet={mobileBanner} />
          <img src={desktopBanner} alt="Reteish Sharma Masterclass" className="w-full h-full object-cover object-center" />
        </picture>

        <div className="absolute inset-0 bg-black/25"></div>

        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-black/60"></div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 max-[768px]:self-start max-[768px]:pt-8">

          <div className="ml-auto max-w-[560px] text-white text-right max-[768px]:max-w-[340px]">

            <p className="text-xs sm:text-sm tracking-[0.35em] uppercase mb-4">
              Reteish Sharma Masterclass
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-[0.95] tracking-tight mb-6 max-[768px]:text-[36px] max-[768px]:leading-[1] max-[768px]:mb-4">
              FROM VISION
              <br />
              TO VALUE.
            </h1>

            <p className="text-xs sm:text-base leading-relaxed max-w-[520px] ml-auto mb-8 max-[768px]:text-[12px] max-[768px]:leading-[1.5] max-[768px]:mb-5">
              Learn the thinking, strategy and practical principles behind building a distinctive brand and creating meaningful business growth.
            </p>

           

          </div>

        </div>

      </section>

      {/* =========================================================
    RSM INTRODUCTION
     ========================================================= */}
      <section className="pt-16 md:pt-24 pb-16 md:pb-24 bg-[#f8f5ef]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

            {/* LEFT */}
            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
                Reteish Sharma Masterclass
              </p>

              <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[68px] lg:text-[78px] font-normal leading-[0.98] tracking-[-0.03em] text-[#454545]">
                Build a premium brand.
                <br />
                Build a business that lasts.
              </h2>

              <div className="w-16 h-px bg-[#777] mt-8" />

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5 lg:pt-8">

              <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
                A practical masterclass by Reteish Sharma for entrepreneurs
                who want to build stronger brands, attract better clients
                and scale with clarity.
              </p>

              <p className="mt-6 text-[14px] md:text-[15px] leading-[1.9] text-[#707070] max-w-md">
                Learn from Reteish Sharma&apos;s experience in building
                premium businesses, developing strong positioning and
                creating systems for sustainable growth.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          MASTERCLASS IMAGE
      ========================================================= */}
      <section className="pb-16 md:pb-24">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="relative w-full h-[300px] sm:h-[430px] md:h-[550px] lg:h-[680px] rounded-[20px] md:rounded-[24px] overflow-hidden">

            <img
              src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787640262/Masterclass.png"
              alt="Reteish Sharma Masterclass"
              className="w-full h-full object-cover"
            />

          </div>

        </div>

      </section>

      {/* =========================================================
          ABOUT THE MASTERCLASS
      ========================================================= */}
      <section className="border-t border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-2 border-l border-[#c9c8c2]">

            {/* ABOUT */}
            <div className="border-r border-b border-[#c9c8c2] bg-[#f8f5ef] p-8 sm:p-10 md:p-14 lg:p-16 min-h-[360px]">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-7">
                The Masterclass
              </p>

              <h2 className="font-serif text-[36px] sm:text-[44px] md:text-[52px] leading-[1.05] font-normal text-[#454545]">
                Stop building
                <br />
                projects.
                <br />
                Start building
                <br />
                a brand.
              </h2>

              <div className="w-12 h-px bg-[#777] mt-8" />

            </div>

            {/* DESCRIPTION */}
            <div className="border-r border-b border-[#c9c8c2]  p-8 sm:p-10 md:p-14 lg:p-16">

              <p className="uppercase tracking-[0.24em] text-[10px] md:text-xs text-[#777] mb-7">
                What RSM Is About
              </p>

              <p className="text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                Great projects can build a reputation. A great brand
                builds a legacy.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                RSM is designed for entrepreneurs and business owners
                in the interior, construction, design and architecture
                space who want stronger positioning, premium clients,
                better systems and sustainable growth.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060]">
                The masterclass brings together practical,
                experience-led strategies that can be applied directly
                inside your business.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          ABOUT RETEISH
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32 border-b border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">

            {/* IMAGE */}
            <div className="lg:col-span-5">

              <div className="relative h-[500px] sm:h-[600px] lg:h-[680px] rounded-[20px] overflow-hidden">

                <img
                  src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg"
                  alt="Reteish Sharma"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

            {/* CONTENT */}
            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
                Meet Your Mentor
              </p>

              <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[0.98] font-normal text-[#454545]">
                Reteish
                <br />
                Sharma.
              </h2>

              <div className="w-16 h-px bg-[#777] mt-8" />

              <p className="mt-8 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                Reteish Sharma is an entrepreneur and private business
                coach who works with founders that want to scale with
                clarity and control.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                He is the founder of Zynna, Wedcovers, Drapeskart and
                Decor Guild — leading brands in home furnishings,
                hotel FF&E and custom window dressings with a strong
                global presence.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                Through Zynna, he has partnered with leading hotel
                chains, delivering value-engineered bespoke window
                solutions across India and international markets.
              </p>

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[#606060] max-w-[650px]">
                Today, Reteish provides practical, experience-led
                mentorship focused on execution, systems and
                sustainable growth.
              </p>

              <div className="mt-9 pt-7 border-t border-[#d1d0ca]">

                <p className="text-[11px] md:text-xs leading-6 text-[#777] uppercase tracking-[0.08em]">
                  Entrepreneur · Private Business Coach · Founder
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          WHAT YOU WILL LEARN
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32 bg-[#f8f5ef]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="max-w-[760px] mb-14 md:mb-20">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
              Inside RSM
            </p>

            <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
              What you will
              <br />
              learn.
            </h2>

            <div className="w-16 h-px bg-[#777] mt-8" />

          </div>

          <div className="border-t border-[#d1d0ca]">

            {learningPoints.map((item) => (

              <div
                key={item.number}
                className="grid grid-cols-1 md:grid-cols-[100px_300px_1fr] gap-5 md:gap-8 py-9 md:py-12 border-b border-[#d1d0ca]"
              >

                <div>
                  <span className="font-serif text-[28px] md:text-[32px] text-[#b7b5ae]">
                    {item.number}
                  </span>
                </div>

                <div>

                  <h3 className="font-serif text-[27px] md:text-[32px] leading-[1.15] text-[#454545]">
                    {item.title}
                  </h3>

                </div>

                <div>

                  <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[620px]">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================================================
          BOOKS
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32  border-y border-[#d1d0ca]">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 md:px-10 lg:px-16">

          <div className="max-w-[760px] mb-14 md:mb-16">

            <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
              Included With The Masterclass
            </p>

            <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1] font-normal text-[#454545]">
              Knowledge that
              <br />
              continues beyond
              <br />
              the session.
            </h2>

            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-[#606060] max-w-[650px]">
              Continue your learning with four focused resources
              covering brand building, premium pricing, client
              acquisition and sustainable growth.
            </p>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

            {masterclassBooks.map((book) => (

              <article
                key={book.title}
                className="bg-[#f8f5ef] border border-[#d1d0ca] overflow-hidden"
              >

                <div className="h-[230px] sm:h-[320px] lg:h-[390px]">

                  <img
                    src={`https://www.reteishsharma.com/${book.image}`}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />

                </div>

                <div className="p-5 sm:p-7">

                  <h3 className="font-serif text-[21px] sm:text-[26px] leading-[1.15] text-[#454545]">
                    {book.title}
                  </h3>

                  <p className="mt-4 text-[12px] sm:text-[14px] leading-[1.7] text-[#707070]">
                    {book.description}
                  </p>

                  <p className="mt-5 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#999]">
                    RSM Resource
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =========================================================
          WHO IS RSM FOR
      ========================================================= */}
      <section className="py-20 md:py-28 lg:py-32">

        <div className="max-w-[1100px] mx-auto px-6 sm:px-8 md:px-10 text-center">

          <p className="uppercase tracking-[0.28em] text-[10px] md:text-xs text-[#777] mb-6">
            Who Is It For?
          </p>

          <h2 className="font-serif text-[42px] sm:text-[52px] md:text-[64px] leading-[1.05] text-[#454545]">
            For founders ready
            <br />
            to build something lasting.
          </h2>

          <div className="w-16 h-px bg-[#777] mx-auto mt-8" />

          <p className="max-w-[680px] mx-auto mt-8 text-[14px] md:text-[15px] leading-[1.9] text-[#606060]">
            RSM is created for entrepreneurs and business owners
            who are ready to move beyond simply delivering work and
            start building a business with stronger positioning,
            recognition and long-term value.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 mt-12">

            {[
              "Interior Entrepreneurs",
              "Construction Businesses",
              "Design Studios",
              "Contractors",
              "Architecture Firms",
              "Growing Founders",
            ].map((item) => (

              <div
                key={item}
                className="border border-[#d1d0ca] bg-[#f8f5ef] px-4 py-6 sm:py-8 text-[11px] sm:text-[13px] uppercase tracking-[0.08em] text-[#555]"
              >
                {item}
              </div>

            ))}

          </div>

        </div>

      </section>



    </main>
  );
};

export default RSM;