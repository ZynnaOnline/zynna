import React , { useEffect } from "react";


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
    
   <section className="w-full h-[80vh] sm:h-[65vh] md:h-[70vh] lg:h-[100vh] overflow-hidden bg-black">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 border-b border-neutral-200 pb-14 md:pb-20">
          <div className="lg:col-span-4">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
              Zynna Affiliate
            </p>

            <h1 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.7rem] leading-[1.02] tracking-tight">
              Zynna Affiliate
            </h1>
          </div>

          <div className="lg:col-span-8">
            <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
              Zynna Affiliate is the growth and expansion arm of the Zynna
              ecosystem, designed to scale the brand’s presence through a
              capital-efficient and partnership-driven model.
            </p>

            <p className="mt-6 text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
              Built on a strategic three-tier structure, it includes exclusive
              brand outlets through franchise partnerships, white-label
              manufacturing support for independent designers and emerging
              brands, and shop-in-shop integrations within high-traffic
              furniture and décor stores.
            </p>

            <p className="mt-6 text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
              Through this flexible and scalable approach, Zynna Affiliate
              extends the brand’s reach while maintaining design integrity,
              operational efficiency, and a consistent luxury experience across
              markets.
            </p>
          </div>
        </div>

        {/* Our 3-Tier Affiliate Model */}
        <div className="py-14 md:py-20 border-b border-neutral-200">
          <div className="max-w-4xl mb-10 md:mb-14">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
              Our 3-Tier Affiliate Model
            </p>

            <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight">
              Our 3-Tier Affiliate Model
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 xl:gap-8">
            {affiliateTiers.map((tier, index) => (
              <div
                key={tier.number}
                className={`relative pt-6 ${
                  index !== 0 ? "xl:border-l xl:border-neutral-200 xl:pl-8" : ""
                }`}
              >
                <div className="w-12 h-[1px] bg-neutral-300 mb-6" />

                <span className="block font-serif text-[1.4rem] sm:text-[1.6rem] md:text-[1.8rem] text-neutral-300 leading-none">
                  {tier.number}
                </span>

                <h3 className="mt-5 font-serif text-[1.2rem] sm:text-[1.35rem] md:text-[1.55rem] leading-tight text-neutral-900">
                  {tier.title}
                </h3>

                <p className="mt-5 text-[15px] sm:text-base leading-8 text-neutral-700">
                  {tier.intro}
                </p>

                <div className="mt-6 space-y-4">
                  {tier.points.map((point, pointIndex) => (
                    <div key={pointIndex} className="flex items-start gap-3">
                      <span className="mt-[11px] h-[4px] w-[4px] rounded-full bg-neutral-400 shrink-0" />
                      <p className="text-[14px] sm:text-[15px] leading-7 text-neutral-700">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Who Can Partner With Us */}
        <div className="py-14 md:py-20 border-b border-neutral-200">
          <div className="max-w-4xl mb-10 md:mb-14">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
              Who Can Partner With Us?
            </p>

            <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight">
              Who Can Partner With Us?
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 border-t border-neutral-200">
            {partnerTypes.map((item, index) => (
              <div
                key={index}
                className="py-5 md:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                <div className="md:col-span-2">
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-neutral-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="md:col-span-10">
                  <p className="font-serif text-[1.1rem] sm:text-[1.22rem] md:text-[1.35rem] text-neutral-900">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

        <div className="w-full flex justify-center mt-5">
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

export default Affiliate;