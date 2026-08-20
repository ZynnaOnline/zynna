import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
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
      prev === 0 ? bannerImages.length - 1 : prev - 1,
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim(),
    };

    if (!data.fullName || !data.email || !data.phone) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all required fields",
      });

      return;
    }

    try {
      const res = await axios.post(API.contact, data);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: res.data.message || "Enquiry submitted successfully!",
      });

      form.reset();
    } catch (error) {
      console.log("FULL ERROR:", error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || error.message || "Server error",
      });
    }
  };

  return (
    <>
     
      {/* =========================================================
          HERO BANNER
      ========================================================= */}

      <section
        className="w-full bg-[#f8f5ef] overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative grid grid-cols-1 lg:grid-cols-2 min-h-[75vh] lg:min-h-[calc(100vh-120px)]">
          {/* LEFT SIDE */}
          <div className="relative flex items-center px-6 sm:px-10 md:px-14 lg:px-20 py-16 lg:py-20 order-2 lg:order-1">
            {bannerImages.map((item, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex items-center px-6 sm:px-10 md:px-14 lg:px-20 transition-opacity duration-700 ${
                  currentSlide === index
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Link to={item.link} className="block w-full">
                  <div className="max-w-xl">
                    <div className="w-16 h-px bg-[#832a32] mb-7" />

                    <p className="text-[#832a32] text-xs sm:text-sm tracking-[0.25em] uppercase mb-5">
                      Zynna
                    </p>

                    <h1 className="text-[#1f1f1f] text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] font-light">
                      Luxury Furnishing
                      <br />
                      For Refined Spaces.
                    </h1>
                  </div>
                </Link>
              </div>
            ))}
            
            {/* DESKTOP ARROWS */}
            <button
              onClick={goToPrevSlide}
              className="hidden lg:flex absolute bottom-10 left-10 z-30 w-14 h-14 rounded-full border border-[#1f1f1f] items-center justify-center text-[30px] text-black leading-none"
            >
              ‹
            </button>

            <button
              onClick={goToNextSlide}
              className="hidden lg:flex absolute bottom-10 left-28 z-30 w-14 h-14 rounded-full border border-[#1f1f1f] items-center justify-center text-[30px] text-black leading-none"
            >
              ›
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative min-h-[50vh] lg:min-h-full order-1 lg:order-2">
            {bannerImages.map((item, index) => (
              <Link
                to={item.link}
                key={index}
                className={`absolute inset-0 block transition-opacity duration-700 ${
                  currentSlide === index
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
              </Link>
            ))}

            {/* SLIDER INDICATORS */}
            <div className="absolute bottom-6 right-6 sm:right-10 z-30 flex gap-2">
              {bannerImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-[2px] transition-all duration-300 ${
                    currentSlide === index ? "w-10 bg-white" : "w-5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}
      <div className="w-full bg-white text-[#1a1a1a]">
      
        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 py-16 md:py-24">
          {/* =====================================================
        FORM AREA
    ===================================================== */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 pt-14 md:pt-20">
            {/* FORM LABEL */}
            <div className="lg:col-span-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-5">
                Enquiry Form
              </p>

              <h3 className="text-[32px] sm:text-[38px] md:text-[46px] font-light leading-[1.08] tracking-[-0.02em]">
                Tell Us About
                <br className="hidden sm:block" />
                Your Requirement
              </h3>
            </div>

            {/* FORM */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#e7e1d8]"
              >
                {/* FULL NAME */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Full Name <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Enter your full name"
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                text-[16px]
                sm:text-[17px]
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* EMAIL */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Email Address <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email address"
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                text-[16px]
                sm:text-[17px]
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* PHONE */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Phone Number <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Enter your phone number"
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                text-[16px]
                sm:text-[17px]
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* MESSAGE */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Project Requirement
                  </label>

                  <textarea
                    name="message"
                    placeholder="Tell us about your space or project..."
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                h-32
                resize-none
                text-[16px]
                sm:text-[17px]
                leading-8
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* SUBMIT */}
                <div className="pt-8 md:pt-10">
                  <button
                    type="submit"
                    className="
                inline-flex
                items-center
                justify-center
                bg-[#832a32]
                hover:bg-[#6f2229]
                text-white
                px-8
                sm:px-10
                py-4
                rounded-full
                text-[11px]
                sm:text-xs
                tracking-[0.18em]
                uppercase
                transition-all
                duration-300
                shadow-sm
              "
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>

 
    </>
  );
};

export default HomeBanner;
