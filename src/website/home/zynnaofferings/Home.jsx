import React, { useEffect, useState }  from "react";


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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 border-b border-neutral-200 pb-14 md:pb-20">
          <div className="lg:col-span-4">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
              Zynna Home
            </p>

            <h1 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.7rem] leading-[1.02] tracking-tight">
              Zynna Home
            </h1>
          </div>

          <div className="lg:col-span-8">
            <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
              Zynna Home represents Zynna’s expansion into the broader home
              lifestyle segment, offering a curated range of bed and bath
              linens, décor pieces, and refined home accessories.
            </p>

            <p className="mt-6 text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
              Designed to complement modern living, the brand operates through
              retail showrooms, e-commerce platforms, and select lifestyle
              boutiques, enabling Zynna to extend its design philosophy and
              capture a larger share of the contemporary home experience.
            </p>
          </div>
        </div>

    
       {/* The Stories We Tell */}
       {/* The Stories We Tell */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-14 md:py-20 border-b border-neutral-200">
  
  {/* Left Side */}
  <div className="lg:col-span-4">
    <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
      The Stories We Tell
    </p>

    <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight mb-5">
      The Stories We Tell
    </h2>

    <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
      Each collection is inspired by environments, moods, and ways of living.
    </p>
  </div>

  {/* Right Side */}
  <div className="lg:col-span-8">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-8">

      {/* Thread Stories */}
      <div className="text-center px-2">
        <img
          src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074611/Thread_Stories_black_logo_xox24s.png"
          alt="Thread Stories"
          className="h-14 md:h-16 mx-auto object-contain"
        />

        <p className="mt-6 text-[14px] md:text-[15px] text-neutral-600 leading-7 max-w-xs mx-auto">
          Coordinated rooms created with embroidery.
          <br />
        
          Pick the curtains, pair them with cushions and runners, and create
          beautiful rooms in a jiffy.
        </p>
      </div>

      {/* Maison Stories */}
      <div className="text-center px-2">
        <img
          src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Maison_Stories_black_logo_kbtelg.png"
          alt="Maison Stories"
          className="h-14 md:h-16 mx-auto object-contain"
        />

        <p className="mt-6 text-[14px] md:text-[15px] text-neutral-600 leading-7 max-w-xs mx-auto">
          A coordinated collection of bed linen with matching cushions,
          runners, and gifts !!
        </p>
      </div>

      {/* Print Stories */}
      <div className="text-center px-2">
        <img
          src="https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png"
          alt="Print Stories"
          className="h-14 md:h-16 mx-auto object-contain"
        />

        <p className="mt-6 text-[14px] md:text-[15px] text-neutral-600 leading-7 max-w-xs mx-auto">
          Printed ensembles !!
       
          <br />
          Pick your drapes, match a cushion, add a table runner, and even pair
          it with wallpaper to create your designer den.
        </p>
      </div>

    </div>
  </div>

</div>
      


        {/* Global Availability */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-14 md:pt-20">
          <div className="lg:col-span-4">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-neutral-500 mb-4">
              Global Availability
            </p>

            <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] leading-tight">
              Global Availability
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="max-w-3xl text-[15px] sm:text-base md:text-[17px] leading-8 text-neutral-700">
              Zynna Homes collections are available worldwide through select
              premium showrooms, furniture stores, and design studios aligned
              with our design values.
            </p>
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

export default Home;