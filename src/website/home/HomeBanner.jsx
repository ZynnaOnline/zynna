import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Footer from "../../component/Footer";
import { FaWhatsapp } from "react-icons/fa";

const bannerImages = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273879/zynna_curtain_1_tbqasg.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/curtain_m_size_dvwv7i.png",
    link: "/curtains",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668792/Curtains-removebg-preview_i2hol5.png",
  },
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777526095/WhatsApp_Image_2026-04-29_at_4.08.44_PM_gt4tlh.jpg",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/textile_m_size_ubonin.png",
    link: "/textiles",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668804/Textiles-removebg-preview_bluxsj.png",
  },
  {
    desktopImage:
      " https://res.cloudinary.com/dbkji7rbd/image/upload/v1778502579/zynna_home.._kvwaka.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778502578/zynna_home_mobile_formate_vth8id.jpg",
    link: "/home",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668792/Home-removebg-preview_kg19tu.png",

  },
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273878/zynna_affililate_2_ddxe5m.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/Affiliate_m_size_baentq.png",
    link: "/affiliate",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668792/Affiliate-removebg-preview_eeldia.png",
  },
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273878/zynna_project_oqhozr.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/project_m_size_i7mkqk.png",
    link: "/projects",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668799/Projects-removebg-preview_wvgy9l.png",
  },

];


const bannerImage = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273879/zynna_curtain_1_tbqasg.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/curtain_m_size_dvwv7i.png",
    link: "/curtains",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779187739/Zynna_Thing_Curtain_lcwlin.png",
  },
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777526095/WhatsApp_Image_2026-04-29_at_4.08.44_PM_gt4tlh.jpg",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/textile_m_size_ubonin.png",
    link: "/textiles",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779187738/Zynna_Textiles_wqvgwu.png",
   },
  {
    desktopImage:
      " https://res.cloudinary.com/dbkji7rbd/image/upload/v1778502579/zynna_home.._kvwaka.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778502578/zynna_home_mobile_formate_vth8id.jpg",
    link: "/home",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779187739/Zynna_Home_upon3q.png",

  },
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273878/zynna_affililate_2_ddxe5m.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/Affiliate_m_size_baentq.png",
    link: "/affiliate",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668792/Affiliate-removebg-preview_eeldia.png",
  },
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273878/zynna_project_oqhozr.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/project_m_size_i7mkqk.png",
    link: "/projects",
    logo: "https://res.cloudinary.com/dbkji7rbd/image/upload/v1778668799/Projects-removebg-preview_wvgy9l.png",
  },

];

const HomeBanner = ({ loaderFinished }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (loaderFinished) setCurrentSlide(0);
  }, [loaderFinished]);

  useEffect(() => {
    if (!loaderFinished) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [loaderFinished]);

  const goToPrevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? bannerImages.length - 1 : prev - 1
    );
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;

    const endX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - endX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToNextSlide();
      } else {
        goToPrevSlide();
      }
    }

    touchStartX.current = null;
  };

  return (
    <>

       {/*first logo banner */}
      <section
        className="w-full h-[65vh] md:h-[75vh] lg:h-[85vh] overflow-hidden bg-white"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative w-full h-full">
          {bannerImages.map((item, index) => (
            <Link
              to={item.link}
              key={index}
              className={`absolute inset-0 block transition-opacity duration-700 ${currentSlide === index
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
                }`}
            >
              <picture>
                <source
                  media="(max-width: 768px)"
                  srcSet={item.mobileImage}
                />
                <img
                  src={item.desktopImage}
                  alt="Zynna Banner"
                  className="w-full h-full object-cover"
                />
              </picture>

              <div className="absolute inset-0 bg-black/20" />
          

             <div className="absolute top-6 left-6 sm:top-8 sm:left-10 md:top-10 md:left-14 lg:top-12 lg:left-20 z-20">
  
  <div className="bg-white/2 backdrop-blur-sm px-4 py-3 rounded-md ">
    
    <div className="w-[120px] sm:w-[180px] md:w-[240px] lg:w-[300px] flex items-center justify-center">
      <img
        src={item.logo}
        alt="Zynna Logo"
        className="w-full h-auto object-contain"
      />
    </div>

  </div>

</div>
            </Link>
          ))}

          <button
            onClick={goToPrevSlide}
            className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 z-30 text-white text-4xl lg:text-5xl cursor-pointer"
          >
            ‹
          </button>

          <button
            onClick={goToNextSlide}
            className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 z-30 text-white text-4xl lg:text-5xl cursor-pointer"
          >
            ›
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-[2px] w-6 sm:w-8 md:w-12 ${currentSlide === index ? "bg-white" : "bg-white/40"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>



      {/*second logo banner */}

        <section
        className="w-full h-[65vh] md:h-[75vh] lg:h-[85vh] overflow-hidden bg-white"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative w-full h-full">
          {bannerImage.map((item, index) => (
            <Link
              to={item.link}
              key={index}
              className={`absolute inset-0 block transition-opacity duration-700 ${currentSlide === index
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
                }`}
            >
              <picture>
                <source
                  media="(max-width: 768px)"
                  srcSet={item.mobileImage}
                />
                <img
                  src={item.desktopImage}
                  alt="Zynna Banner"
                  className="w-full h-full object-cover"
                />
              </picture>

              <div className="absolute inset-0 bg-black/20" />
          

             <div className="absolute top-6 left-6 sm:top-8 sm:left-10 md:top-10 md:left-14 lg:top-12 lg:left-20 z-20">
  
  <div className="  ">
    
    <div className="w-[120px] sm:w-[180px] md:w-[240px] lg:w-[400px] flex items-center justify-center">
      <img
        src={item.logo}
        alt="Zynna Logo"
        className="w-full h-auto object-contain"
      />
    </div>

  </div>

</div>
            </Link>
          ))}

          <button
            onClick={goToPrevSlide}
            className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 z-30 text-white text-4xl lg:text-5xl cursor-pointer"
          >
            ‹
          </button>

          <button
            onClick={goToNextSlide}
            className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 z-30 text-white text-4xl lg:text-5xl cursor-pointer"
          >
            ›
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-[2px] w-6 sm:w-8 md:w-12 ${currentSlide === index ? "bg-white" : "bg-white/40"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>







      <section className="w-full bg-white text-[#1f1f1f]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[20px] tracking-[0.28em] uppercase text-[#832a32] mb-4">
                About Zynna
              </p>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl leading-tight">
                A luxury furnishing ecosystem shaped by heritage, craft, and scale.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-sm sm:text-base lg:text-[17px] leading-7 sm:leading-8 text-[#1f1f1f]/80">
                Zynna is a high-end, vertically integrated textile and home decor ecosystem that has evolved from a 1970s heritage retail business into one of India’s most comprehensive luxury furnishing platforms. Its strength lies in a closed-loop model that controls every stage of the value chain—from exclusive global sourcing and in-house manufacturing to bespoke retail, commercial projects, and a scalable affiliate network.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#e5e2de]">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="space-y-10">
              {[
                {
                  title: "Zynna Curtains",
                  text: "The couture face of the company, focused on bespoke luxury curtains and made-to-measure drapery solutions.",
                  link: "/curtains",
                },
                {
                  title: "Zynna Textiles",
                  text: "The B2B engine of the ecosystem, supplying materials and driving reach across the Indian furnishing market. Supply fabric and trims and more....",
                  link: "/textiles",
                },
                {
                  title: "Zynna Projects",
                  text: "The contract and institutional division, built for large-scale hospitality and commercial.",
                  link: "/projects",
                },
                {
                  title: "Zynna Home",
                  text: "A lifestyle-driven expansion into the broader home décor segment, bringing refinement into everyday interiors.",
                  link: "/home",
                },
                {
                  title: "Zynna Affiliate",
                  text: "The growth and expansion arm, designed to scale the brand efficiently through strategic partnerships and networks.",
                  link: "/affiliate",
                },
                {
                  title: "RSD",
                  text: "A specialised division dedicated to design strategy, detailing, and execution excellence across premium spaces.",
                  link: "/rsd",
                },
              ].map((item, index) => (
                <Link
                  to={item.link}
                  key={index}
                  className="block border-b border-[#e5e2de] pb-6 cursor-pointer"
                >
                  <h3 className=" text-xl sm:text-2xl mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/75">
                    {item.text}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-[#e5e2de]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 space-y-14 sm:space-y-16 lg:space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-[20px] tracking-[0.28em] uppercase text-[#832a32] mb-4"> The Foundation </p>
                <h3 className=" text-2xl sm:text-3xl lg:text-4xl leading-tight"> The core infrastructure behind the Zynna standard. </h3>
              </div>
              <div className="lg:col-span-8 space-y-8"> <div>
                <h4 className="text-lg sm:text-xl font-medium mb-2"> The Global Sourcing Hub </h4>
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80"> Zynna maintains exclusive partnerships
                  with iconic international editors such as Thevenon. Combined with sourcing from
                  China and domestic mills, this enables access to over 30,000 unique fabrics, many of which remain unavailable elsewhere
                  in the Indian market. </p> </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-medium mb-2"> The Central Manufacturing Unit </h4>
                  <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80"> At the heart of the ecosystem lies a dedicated stitching
                    and finishing facility. Unlike luxury retailers that often outsource, Zynna ensures precision tailoring, hand-finished detailing,
                    steam ironing, and quality consistency across every vertical. </p>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-medium mb-2"> The Logistics Engine </h4>
                  <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80"> Through a hybrid supply chain, the business balances zero-stock air
                    sourcing for ultra-exclusive order-on-cut fabrics with smart-stock sea movement for high-volume collections, supporting growth while
                    protecting margins and timelines. </p>
                </div>
              </div>
            </div>
            <div className="border-t border-[#e5e2de] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-[20px] tracking-[0.28em] uppercase text-[#832a32] mb-4"> The Studio </p>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl leading-tight"> A collaborative design destination where ideas take shape. </h3>
              </div>
              <div className="lg:col-span-8">
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80"> Located at the S-56/20, DLF Phase-III, Gurgaon, India–122002,
                  Zynna’s 20,000 sq. ft. experience and design centre is a collaborative environment where ideas take shape. Clients can experience
                  fabrics in motion, explore materials, and develop design concepts alongside our experts. Alongside the experts and showcase the waste display sections.
                </p>
              </div>
            </div>
            <div className="border-t border-[#e5e2de] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-[20px] tracking-[0.28em] uppercase text-[#832a32] mb-4"> Art & Craft </p>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl leading-tight"> Curtains designed as functional works of art. </h3>
              </div>
              <div className="lg:col-span-8">
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80"> At Zynna, every curtain is crafted as a functional work of art, blending elegance with precision.
                  Through thoughtful fabric selection, perfect fall, and expert craftsmanship, we create bespoke curtains that feel timeless and refined. </p>
              </div>
            </div>
            <div className="border-t border-[#e5e2de] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-[20px] tracking-[0.28em] uppercase text-[#832a32] mb-4"> Find Us </p>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl leading-tight"> Experience the brand through our design centre and partner network.
                </h3>
              </div>
              <div className="lg:col-span-8 space-y-5">
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80">
                  <span className="font-medium text-[#1f1f1f]"> Zynna Experience & Design Centre </span>
                  <br /> S-56/20, DLF Phase-III, Gurgaon – 122002, India </p>
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/80"> Zynna’s custom curtain collections are also available through select premium drapery showrooms
                  and trusted design partners across key markets. Our growing presence ensures that Zynna’s craftsmanship, fabrics, and bespoke expertise remain accessible
                  to clients seeking refined, made-to-measure window solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
        <a
          href="https://wa.me/918800361361"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 right-5 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition duration-300"
        >
          <FaWhatsapp className="text-3xl" />
        </a>


      </section>




      <Footer />
    </>
  );
};

export default HomeBanner;