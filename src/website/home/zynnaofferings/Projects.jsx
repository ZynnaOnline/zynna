import React, { useEffect } from "react";

const projects = [
  {
    title: "Green Park, New Delhi",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Gurugram",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Vasant Vihar, New Delhi",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  },
];

const whatWeDo = [
  "Curtains & Drapery Systems",
  "Motorized Blinds & Window Coverings",
  "Bed & Bath Linens",
  "Upholstery & Soft Furnishings",
  "Custom Fabric Solutions",
];

const industriesWeServe = [
  "Hospitality – Hotels, Resorts, Service Apartments",
  "Healthcare – Hospitals, Clinics, Wellness Centres",
  "Corporate – Offices, Co-working Spaces, Institutions",
];

const executionSteps = [
  "Requirement Understanding",
  "Site Measurement & Consultation",
  "Design & Material Selection",
  "Sampling & Approvals",
  "Manufacturing & Quality Check",
  "Delivery & Installation",
];

const whyChoose = [
  "Trusted legacy and industry expertise",
  "Strong backend manufacturing capability",
  "Custom solutions for every project scale",
  "Seamless coordination with architects & designers",
  "Focus on durability, compliance, and aesthetics",
];

const banners = [
  {
    desktopImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273878/zynna_project_oqhozr.png",
    mobileImage:
      "https://res.cloudinary.com/dbkji7rbd/image/upload/v1777273873/project_m_size_i7mkqk.png",
  },
];

const projectLogos = [
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/Banks02_beprji.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/Banks01_kisrtr.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/corporate01_zdzvga.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/corporate03_t0jhaa.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/corporate02_tn8buo.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/corporate04_inzs7p.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088781/corporate05_r38exz.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088789/corporate08_uw8gqh.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088789/corporate09_qm61qr.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088789/corporate06_ddodpj.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088790/corporate10_zejvp1.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088790/education02_kwxrlw.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088790/education01_dnpyxe.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088805/education03_il304j.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088826/embassy01_j616wf.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088845/embassy02_gon30w.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088865/Hospital02_elom3g.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088865/Hotels01_jzzlct.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088865/embassy03_rq7co8.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088865/Hotels02_ogpzxi.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088866/Hotels03_ys5hpe.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088865/Hospital01_h7xnnm.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088866/Hotels04_e5pmpf.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088866/Hotels05_btpcp4.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088866/Hotels07_mlfpcl.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088866/Hotels08_aa9ehz.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088866/Hotels06_p7kxvn.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088867/restaurant01_xilxiz.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088883/restaurant02_y58lmv.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088903/restaurant03_edpa3l.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1779088903/restaurant04_f53ybp.png",
];

const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* HERO BANNER */}
      <section className="w-full h-[58vh] sm:h-[65vh] md:h-[75vh] lg:h-[88vh] overflow-hidden bg-[#454545]">
        <div className="w-full h-full">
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

      {/* MAIN */}
      <section className="bg-[#faf9f5] text-[#454545] min-h-screen">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24 lg:py-28">

          {/* HERO CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start border-b border-[#d1d0ca] pb-16 md:pb-20">

            <div className="lg:col-span-7">

              <p className="uppercase tracking-[0.28em] text-[10px] sm:text-[11px] text-[#777] mb-6">
                Zynna Projects
              </p>

              <h1 className="font-serif text-[2.5rem] sm:text-[3.2rem] md:text-[4rem] lg:text-[4.6rem] font-normal leading-[1.02] tracking-[-0.025em] mb-7 text-[#454545]">
                Engineered for Scale.
                <br />
                Designed for Excellence.
              </h1>

              <div className="w-16 h-px bg-[#777] mb-8" />

              <p className="text-[15px] sm:text-base md:text-[17px] leading-8 text-[#606060] max-w-3xl">
                Zynna Projects is the commercial B2B division of the Zynna ecosystem,
                specializing in large-scale institutional and contract solutions. It
                caters to the evolving needs of the hospitality, healthcare, and
                corporate sectors with precision, reliability, and design expertise.
              </p>

            </div>

            <div className="lg:col-span-5">

              <img
                src={projects[0].image}
                alt="Zynna Projects luxury furnishing and curtain installation"
                className="w-full h-[300px] sm:h-[380px] md:h-[460px] lg:h-[540px] object-cover"
              />

            </div>

          </div>

          {/* WHAT WE DO */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="max-w-5xl mb-12 md:mb-14">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                What We Do
              </p>

              <h2 className="font-serif text-[2rem] sm:text-[2.6rem] md:text-[3.3rem] lg:text-[3.6rem] font-normal leading-[1.08] tracking-[-0.02em]">
                End-to-end furnishing solutions for large-format spaces.
              </h2>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#c9c8c2]">

              {whatWeDo.map((item, index) => (
                <div
                  key={index}
                  className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-7 sm:p-8 md:p-10 min-h-[130px] flex items-center hover:bg-[#f2f0e9] transition-colors duration-300"
                >
                  <p className="text-[15px] md:text-base leading-8 text-[#454545]">
                    {item}
                  </p>
                </div>
              ))}

            </div>

          </div>
                    {/* INDUSTRIES */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="max-w-5xl mb-12 md:mb-14">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                Industries We Serve
              </p>

              <h2 className="font-serif text-[2rem] sm:text-[2.6rem] md:text-[3.3rem] lg:text-[3.6rem] font-normal leading-[1.08] tracking-[-0.02em]">
                Solutions tailored for hospitality, healthcare, and corporate environments.
              </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#c9c8c2]">

              {industriesWeServe.map((item, index) => (
                <div
                  key={index}
                  className="border-r border-b border-[#c9c8c2] bg-[#f5f3ed] p-7 sm:p-8 md:p-10 min-h-[180px] flex items-center hover:bg-[#eeece5] transition-colors duration-300"
                >
                  <p className="text-[15px] md:text-base leading-8 text-[#454545]">
                    {item}
                  </p>
                </div>
              ))}

            </div>

          </div>

          {/* EXECUTION */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="max-w-5xl mb-12 md:mb-14">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                End-to-End Execution
              </p>

              <h2 className="font-serif text-[2rem] sm:text-[2.6rem] md:text-[3.3rem] lg:text-[3.6rem] font-normal leading-[1.08] tracking-[-0.02em]">
                From concept to completion, we manage the entire process.
              </h2>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#c9c8c2]">

              {executionSteps.map((step, index) => (
                <div
                  key={index}
                  className="border-r border-b border-[#c9c8c2] bg-[#faf9f5] p-7 sm:p-8 md:p-10 min-h-[190px]"
                >

                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#888] block mb-5">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="font-serif text-[1.25rem] md:text-[1.4rem] leading-[1.35] text-[#454545]">
                    {step}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* WHY CHOOSE */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="max-w-5xl mb-12 md:mb-14">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                Why Choose Zynna Projects
              </p>

              <h2 className="font-serif text-[2rem] sm:text-[2.6rem] md:text-[3.3rem] lg:text-[3.6rem] font-normal leading-[1.08] tracking-[-0.02em]">
                A reliable partner for premium large-scale furnishing execution.
              </h2>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#c9c8c2]">

              {whyChoose.map((item, index) => (
                <div
                  key={index}
                  className="border-r border-b border-[#c9c8c2] bg-[#f5f3ed] p-7 sm:p-8 md:p-10 min-h-[150px] flex items-start gap-4 hover:bg-[#eeece5] transition-colors duration-300"
                >

                  <span className="mt-[10px] h-[5px] w-[5px] rounded-full bg-[#454545] flex-shrink-0" />

                  <p className="text-[15px] md:text-base leading-8 text-[#454545]">
                    {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* SELECTED PROJECTS */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="mb-12 md:mb-14">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                Selected Project Presence
              </p>

              <h2 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3.2rem] lg:text-[3.5rem] font-normal leading-[1.08] tracking-[-0.02em]">
                Spaces shaped with quiet luxury.
              </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">

              {projects.map((project, index) => (
                <div key={index} className="group">

                  <div className="overflow-hidden bg-[#e8e5dd]">

                    <img
                      src={project.image}
                      alt={`Zynna Projects in ${project.title}`}
                      className="w-full h-[280px] sm:h-[330px] md:h-[360px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                  </div>

                  <div className="pt-5 pb-5 border-b border-[#d1d0ca]">

                    <h3 className="font-serif text-[1.35rem] md:text-[1.5rem] font-normal text-[#454545]">
                      {project.title}
                    </h3>

                  </div>

                </div>
              ))}

            </div>

          </div>
                    {/* OUR APPROACH */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

              <div className="lg:col-span-4">

                <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                  Our Approach
                </p>

                <div className="w-14 h-px bg-[#777]" />

              </div>

              <div className="lg:col-span-8">

                <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] lg:text-[3rem] font-normal leading-[1.12] tracking-[-0.02em] mb-7 text-[#454545]">
                  Balancing functionality, refinement, and long-term performance.
                </h2>

                <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.95] text-[#555] max-w-4xl">
                  At Zynna, every project is guided by a balance of Art & Craft,
                  ensuring that functionality meets refined design. We don’t just
                  supply products—we create environments that elevate user experience.
                </p>

              </div>

            </div>

          </div>

          {/* CTA */}
          <div className="py-16 md:py-20 border-b border-[#d1d0ca]">

            <div className="max-w-5xl">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                Let’s Work Together
              </p>

              <h2 className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.8rem] lg:text-[3rem] font-normal leading-[1.12] tracking-[-0.02em] text-[#454545]">
                Partner with Zynna Projects to bring your spaces to life with precision,
                performance, and premium design.
              </h2>

            </div>

          </div>

        </div>

        {/* CLIENT LOGOS */}
        <section className="w-full py-16 md:py-24 px-5 sm:px-8 md:px-12 lg:px-20 bg-[#f5f3ed]">

          <div className="max-w-[1400px] mx-auto">

            <div className="text-center mb-12 md:mb-16">

              <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-5">
                Our Clients
              </p>

              <div className="w-12 h-px bg-[#777] mx-auto" />

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-12 md:gap-y-16 gap-x-6 md:gap-x-10 items-center">

              {projectLogos.map((logo, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-center min-h-[80px]"
                >

                  <img
                    src={logo}
                    alt={`logo-${index}`}
                    className="
                      w-full
                      max-w-[150px]
                      sm:max-w-[170px]
                      md:max-w-[190px]
                      object-contain
                      opacity-75
                      grayscale
                      transition-all
                      duration-500
                      group-hover:opacity-100
                      group-hover:grayscale-0
                      group-hover:scale-105
                    "
                  />

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* BROCHURE AREA */}
        <section className="w-full bg-[#f5f3ed] px-5 sm:px-8 md:px-12 lg:px-20 pb-14 md:pb-20">

          <div className="max-w-[1400px] mx-auto border-t border-[#d1d0ca] pt-12 md:pt-16">

            <div className="flex flex-col md:flex-row items-center justify-between gap-8">

              <div className="text-center md:text-left">

                <p className="uppercase tracking-[0.24em] text-[10px] sm:text-[11px] text-[#777] mb-4">
                  Zynna Projects
                </p>

                <h3 className="font-serif text-[1.8rem] md:text-[2.3rem] text-[#454545]">
                  Explore Our Complete Brochure
                </h3>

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

      </section>

    </>
  );
};

export default Projects;