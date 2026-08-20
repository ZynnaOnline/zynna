 import React from "react";
 
 
 const Home = () => {
  
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted");

    alert("Thank you! Your enquiry has been submitted.");
  };

   return (
 <>
 {/* =========================================================
          ABOUT ZYNNA
      ========================================================= */}

      <section className="w-full bg-white text-[#1f1f1f]">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[650px]">
          {/* IMAGE */}
          <div className="relative h-[500px] lg:h-auto overflow-hidden">
            <img
              src={bannerImages[1].desktopImage}
              alt="Zynna"
              className="w-full h-full object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className="flex items-center px-6 sm:px-10 md:px-16 lg:px-20 py-16 lg:py-24">
            <div className="max-w-xl">
              <p className="text-sm tracking-[0.28em] uppercase text-[#832a32] mb-5">
                About Zynna
              </p>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.08] font-light mb-8">
                A luxury furnishing ecosystem shaped by heritage, craft, and
                scale.
              </h2>

              <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                Zynna is a high-end, vertically integrated textile and home
                decor ecosystem that has evolved from a 1970s heritage retail
                business into one of India’s most comprehensive luxury
                furnishing platforms. Its strength lies in a closed-loop model
                that controls every stage of the value chain—from exclusive
                global sourcing and in-house manufacturing to bespoke retail,
                commercial projects, and a scalable affiliate network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ZYNNA OFFERINGS
      ========================================================= */}

      <section className="w-full bg-[#f8f7f3] text-[#1f1f1f]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* HEADING */}
            <div className="lg:col-span-4">
              <p className="text-sm tracking-[0.28em] uppercase text-[#832a32] mb-5">
                Zynna
              </p>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-light">
                Our Offerings
              </h2>
            </div>

            {/* ITEMS */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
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
                    className="group border-t border-[#1f1f1f]/15 py-8"
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-light mb-3 group-hover:text-[#832a32] transition">
                          {item.title}
                        </h3>

                        <p className="text-sm leading-7 text-[#1f1f1f]/65">
                          {item.text}
                        </p>
                      </div>

                      <span className="text-2xl transition-transform group-hover:translate-x-2">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOUNDATION
      ========================================================= */}

      <section className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[650px]">
          {/* CONTENT */}
          <div className="px-6 sm:px-10 md:px-16 lg:px-20 py-16 lg:py-24 flex items-center">
            <div className="max-w-xl">
              <p className="text-sm tracking-[0.28em] uppercase text-[#832a32] mb-5">
                The Foundation
              </p>

              <h3 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#832a32] font-light mb-12">
                The core infrastructure behind the Zynna standard.
              </h3>

              <div className="space-y-10">
                <div>
                  <h4 className="text-xl sm:text-2xl font-medium text-[#832a32] mb-3">
                    The Global Sourcing Hub
                  </h4>

                  <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                    Zynna maintains exclusive partnerships with iconic
                    international editors such as Thevenon. Combined with
                    sourcing from China and domestic mills, this enables access
                    to over 30,000 unique fabrics, many of which remain
                    unavailable elsewhere in the Indian market.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl sm:text-2xl font-medium mb-3 text-[#832a32]">
                    The Central Manufacturing Unit
                  </h4>

                  <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                    At the heart of the ecosystem lies a dedicated stitching and
                    finishing facility. Unlike luxury retailers that often
                    outsource, Zynna ensures precision tailoring, hand-finished
                    detailing, steam ironing, and quality consistency across
                    every vertical.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl sm:text-2xl font-medium mb-3 text-[#832a32]">
                    The Logistics Engine
                  </h4>

                  <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                    Through a hybrid supply chain, the business balances
                    zero-stock air sourcing for ultra-exclusive order-on-cut
                    fabrics with smart-stock sea movement for high-volume
                    collections, supporting growth while protecting margins and
                    timelines.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* IMAGE */}
          <div className="h-[500px] lg:h-auto overflow-hidden">
            <img
              src={bannerImages[2].desktopImage}
              alt="Zynna"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          THE STUDIO
      ========================================================= */}

      <section className="w-full bg-[#f8f7f3]">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="h-[500px] lg:h-auto overflow-hidden">
            <img
              src={bannerImages[3].desktopImage}
              alt="Zynna Studio"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center px-6 sm:px-10 md:px-16 lg:px-20 py-16 lg:py-24">
            <div className="max-w-xl">
              <p className="text-sm tracking-[0.28em] uppercase text-[#832a32] mb-5">
                The Studio
              </p>

              <h3 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-light mb-8 text-[#832a32]">
                A collaborative design destination where ideas take shape.
              </h3>

              <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                Located at the S-56/20, DLF Phase-III, Gurgaon, India–122002,
                Zynna’s 20,000 sq. ft. experience and design centre is a
                collaborative environment where ideas take shape. Clients can
                experience fabrics in motion, explore materials, and develop
                design concepts alongside our experts. Alongside the experts and
                showcase the waste display sections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ART & CRAFT
      ========================================================= */}

      <section className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="flex items-center px-6 sm:px-10 md:px-16 lg:px-20 py-16 lg:py-24">
            <div className="max-w-xl">
              <p className="text-sm tracking-[0.28em] uppercase text-[#832a32] mb-5">
                Art & Craft
              </p>

              <h3 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-light mb-8 text-[#832a32]">
                Curtains designed as functional works of art.
              </h3>

              <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                At Zynna, every curtain is crafted as a functional work of art,
                blending elegance with precision. Through thoughtful fabric
                selection, perfect fall, and expert craftsmanship, we create
                bespoke curtains that feel timeless and refined.
              </p>
            </div>
          </div>

          <div className="h-[500px] lg:h-auto overflow-hidden">
            <img
              src={bannerImages[4].desktopImage}
              alt="Zynna Curtains"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          FIND US
      ========================================================= */}

      <section className="w-full bg-[#f8f7f3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-sm tracking-[0.28em] uppercase text-[#832a32] mb-5">
                Find Us
              </p>

              <h3 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-light text-[#832a32]">
                Experience the brand through our design centre and partner
                network.
              </h3>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="border-t border-[#1f1f1f]/15 pt-7">
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                  <span className="font-medium text-[#1f1f1f]">
                    Zynna Experience & Design Centre
                  </span>
                  <br />
                  S-56/20, DLF Phase-III, Gurgaon – 122002, India
                </p>
              </div>

              <div className="border-t border-[#1f1f1f]/15 pt-7">
                <p className="text-sm sm:text-base leading-7 text-[#1f1f1f]/70">
                  Zynna’s custom curtain collections are also available through
                  select premium drapery showrooms and trusted design partners
                  across key markets. Our growing presence ensures that Zynna’s
                  craftsmanship, fabrics, and bespoke expertise remain
                  accessible to clients seeking refined, made-to-measure window
                  solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          IMAGE SHOWCASE
      ========================================================= */}

      <section className="w-full bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-3">
          {bannerImages.slice(0, 3).map((item, index) => (
            <Link
              to={item.link}
              key={index}
              className="group relative block h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden"
            >
              <picture>
                <source media="(max-width: 768px)" srcSet={item.mobileImage} />

                <img
                  src={item.desktopImage}
                  alt="Zynna"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </picture>

              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <img
                  src={item.logo}
                  alt="Zynna Logo"
                  className="w-28 sm:w-36 max-h-14 object-contain object-left"
                />

                <span className="w-10 h-10 rounded-full border border-white text-white flex items-center justify-center text-xl">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================
        BROCHURE
         =========================================================*/}
      <div className="w-full pt-20 pb-10 bg-white flex justify-center px-6 mt-10 md:mt-14">
        <a
          href="/pdf/New Zynna Brochure 2.pdf"
          download
          className="group inline-flex items-center justify-center gap-4 border border-[#555] bg-transparent hover:bg-[#454545] text-[#454545] hover:text-white px-7 md:px-9 py-4 text-[10px] md:text-xs uppercase tracking-[0.17em] transition-all duration-300"
        >
          <span>Download Brochure</span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v12m0 0 4-4m-4 4-4-4m9 8H7"
            />
          </svg>
        </a>
      </div>

      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}
      <div className="w-full bg-white text-[#1a1a1a]">
        {/* =====================================================
       MAIN CONTAINER
  ===================================================== */}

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


  export default Home;

     