import React , { useEffect } from "react";



const internationalBrands = [
  "Bini",
  "Thevenon",
  "Fabricut",
  "Laguna",
  "Pik",
  "DZ Italia",
  "Linder",
  "Anaasa",
];

const homegrownBrands = [
  "Rumi Zara",
  "Zynna Palettes",
  "Linen Library",
  "Fabric Library",
  "Thread Stories",
  "Print Stories",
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

        {/* International Brands */}
        <div className="py-14 md:py-20 border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
                International Brands at Zynna
              </p>

              <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight">
                International Brands at Zynna
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                Zynna Textiles represents some of the most respected
                international textile houses, known globally for their design
                heritage, innovation, and quality standards:
              </p>

              <div className="mt-10 border-t border-neutral-200 pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10">
                  {internationalBrands.map((brand, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 pb-4 border-b border-neutral-100"
                    >
                      <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-neutral-400 min-w-[34px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[1.15rem] sm:text-[1.3rem] md:text-[1.45rem] tracking-[0.01em] text-neutral-900">
                        {brand}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-10 text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                These brands bring global design sensibilities and technical
                expertise, offering fabrics that meet international standards of
                quality and performance.
              </p>
            </div>
          </div>
        </div>

        {/* Homegrown Brands */}
        <div className="py-14 md:py-20 border-b border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
                Homegrown Brands at Zynna
              </p>

              <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight">
                Homegrown Brands at Zynna
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
                Alongside international collections, Zynna Textiles proudly
                showcases thoughtfully developed homegrown brands that reflect
                contemporary design, material honesty, and craftsmanship:
              </p>

              <div className="mt-10 border-t border-neutral-200 pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10">
                  {homegrownBrands.map((brand, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 pb-4 border-b border-neutral-100"
                    >
                      <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-neutral-400 min-w-[34px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[1.15rem] sm:text-[1.3rem] md:text-[1.45rem] tracking-[0.01em] text-neutral-900">
                        {brand}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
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