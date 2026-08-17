import React, { useEffect } from "react";

const affiliateTiers = [
  {
    number: "01",
    title: "Franchise (Exclusive Brand Outlet)",
    intro: "Own a Zynna-branded retail store with a complete turnkey setup.",
    points: [
      "Fully designed showroom with brand identity",
      "Access to full product portfolio",
      "Training, merchandising & marketing support",
      "Ideal for premium retail locations",
    ],
  },
  {
    number: "02",
    title: "White Labelling",
    intro: "Partner with Zynna as your backend manufacturing and sourcing expert.",
    points: [
      "Custom production for designers & brands",
      "Access to Zynna’s factory and sourcing network",
      "Maintain your own brand identity",
      "Scalable and flexible production support",
    ],
  },
  {
    number: "03",
    title: "Shop-in-Shop",
    intro: "Set up a dedicated Zynna display within your existing store.",
    points: [
      "Branded “Zynna Wall” inside furniture or décor stores",
      "Low investment, high visibility model",
      "Curated product selection for faster sales",
      "Ideal for high-footfall retail spaces",
    ],
  },
];

const partnerTypes = [
  "Retail store owners",
  "Interior designers & architects",
  "Furniture & home décor retailers",
  "Entrepreneurs looking to enter the luxury segment",
];

const banners = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273878/zynna_affililate_2_ddxe5m.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/Affiliate_m_size_baentq.png",
  },
];

const Affiliate = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
    <section>
      {/* HERO BANNER */}
      <section className="w-full bg-black overflow-hidden">
        <div className="relative w-full h-[70vh] sm:h-[72vh] md:h-[78vh] lg:h-[92vh]">
          {banners.map((item, index) => (
            <picture key={index} className="block w-full h-full">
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
      <div className="bg-white text-[#1a1a1a]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
          
          {/* INTRO */}
          <section className="py-16 md:py-20 lg:py-24 border-b border-[#e7e1d8]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">

              <div className="lg:col-span-5">
                <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-5">
                  Zynna Affiliate
                </p>

                <h1 className="text-[40px] sm:text-[48px] md:text-[60px] lg:text-[68px] font-light leading-[1.02] tracking-[-0.03em]">
                  Zynna Affiliate
                </h1>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[16px] md:text-[18px] leading-[1.9] text-[#3f3f3f] max-w-3xl">
                  Zynna Affiliate is the growth and expansion arm of the Zynna
                  ecosystem, designed to scale the brand’s presence through a
                  capital-efficient and partnership-driven model.
                </p>

                <p className="mt-7 text-[16px] md:text-[18px] leading-[1.9] text-[#3f3f3f] max-w-3xl">
                  Built on a strategic three-tier structure, it includes exclusive
                  brand outlets through franchise partnerships, white-label
                  manufacturing support for independent designers and emerging
                  brands, and shop-in-shop integrations within high-traffic
                  furniture and décor stores.
                </p>

                <p className="mt-7 text-[16px] md:text-[18px] leading-[1.9] text-[#3f3f3f] max-w-3xl">
                  Through this flexible and scalable approach, Zynna Affiliate
                  extends the brand’s reach while maintaining design integrity,
                  operational efficiency, and a consistent luxury experience across
                  markets.
                </p>
              </div>

            </div>
          </section>
                  {/* OUR 3-TIER AFFILIATE MODEL */}
        <section className="border-b border-[#e7e1d8] py-16 md:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

            {/* SECTION TITLE */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start">

              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-5">
                Our 3-Tier Affiliate Model
              </p>

              <h2 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[52px] font-light leading-[1.08] tracking-[-0.02em]">
                Our 3-Tier Affiliate Model
              </h2>

            </div>

            {/* TIERS */}
            <div className="lg:col-span-8">

              <div className="space-y-0">

                {affiliateTiers.map((tier, index) => (

                  <div
                    key={tier.number}
                    className={`
                      relative py-10 md:py-14
                      ${
                        index !== affiliateTiers.length - 1
                          ? "border-b border-[#e7e1d8]"
                          : ""
                      }
                    `}
                  >

                    {/* NUMBER */}
                    <div className="flex items-start gap-5 md:gap-8">

                      <span className="text-[12px] tracking-[0.2em] text-[#9a8f80] pt-2 shrink-0">
                        {tier.number}
                      </span>

                      <div className="flex-1">

                        {/* TITLE */}
                        <h3 className="text-[25px] sm:text-[29px] md:text-[34px] font-light leading-[1.15] text-[#1f1f1f]">
                          {tier.title}
                        </h3>

                        {/* INTRO */}
                        <p className="mt-5 text-[15px] sm:text-[16px] md:text-[17px] leading-[1.9] text-[#4b4b4b] max-w-2xl">
                          {tier.intro}
                        </p>

                        {/* POINTS */}
                        <div className="mt-7 space-y-4">

                          {tier.points.map((point, pointIndex) => (

                            <div
                              key={pointIndex}
                              className="flex items-start gap-4"
                            >

                              <span className="mt-[10px] w-[5px] h-[5px] rounded-full bg-[#832a32] shrink-0" />

                              <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.8] text-[#555]">
                                {point}
                              </p>

                            </div>

                          ))}

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>


        {/* WHO CAN PARTNER WITH US */}
        <section className="py-16 md:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

            {/* LEFT */}
            <div className="lg:col-span-4">

              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-5">
                Who Can Partner With Us?
              </p>

              <h2 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[52px] font-light leading-[1.08] tracking-[-0.02em]">
                Who Can Partner With Us?
              </h2>

            </div>

            {/* RIGHT */}
            <div className="lg:col-span-8">

              <div className="border-t border-[#e7e1d8]">

                {partnerTypes.map((item, index) => (

                  <div
                    key={index}
                    className="
                      group
                      border-b border-[#e7e1d8]
                      py-7 md:py-9
                      transition-all duration-500
                      hover:pl-3 md:hover:pl-5
                    "
                  >

                    <div className="grid grid-cols-[50px_1fr] md:grid-cols-[70px_1fr] gap-4 md:gap-8 items-start">

                      {/* NUMBER */}
                      <span className="text-[11px] md:text-[12px] tracking-[0.18em] text-[#9a8f80] pt-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* PARTNER TYPE */}
                      <p className="text-[20px] sm:text-[23px] md:text-[27px] font-light leading-[1.3] text-[#1f1f1f] group-hover:text-[#832a32] transition-colors duration-300">
                        {item}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>
        </div>

      </div>


      {/* BROCHURE CTA */}
      <section className="bg-[#f8f6f3] border-t border-[#e7e1d8] py-14 md:py-20">

        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            <div className="text-center md:text-left">

              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-3">
                Zynna Affiliate
              </p>

              <h3 className="text-[25px] md:text-[32px] font-light leading-tight">
                Explore the Zynna opportunity.
              </h3>

            </div>

            <a
              href="/pdf/New Zynna Brochure 2.pdf"
              download
              className="
                inline-flex
                items-center
                gap-3
                bg-[#832a32]
                hover:bg-[#6f2229]
                text-white
                px-7
                py-3.5
                rounded-full
                text-sm
                tracking-wide
                transition-all
                duration-300
                shadow-lg
                shrink-0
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

    </section>

    </>
  );
};

export default Affiliate;