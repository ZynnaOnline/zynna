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
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782128602/WhatsApp_Image_2026-06-11_at_13.58.23_lhguog.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089281/WhatsApp_Image_2026-05-26_at_17.01.54_g9qclk.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286501/1_ecwt02.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286501/2_nqzerl.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/3_mmynr0.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286506/11_d6zyy0.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781089280/WhatsApp_Image_2026-05-26_at_15.20.40_ndqvwm.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/5_nlx6wc.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/4_thy5ff.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286502/6_ujwbrq.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286506/10_xajh3q.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286503/7_djhrwo.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074611/Thread_Stories_black_logo_xox24s.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Print_Stories_black_logo_chiw9s.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781074612/Maison_Stories_black_logo_kbtelg.png",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286505/8_khrgxw.jpg",
  "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782286506/9_v2mo5h.jpg",
];

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className=" overflow-hidden bg-[#f8f8f6] text-[#3f3f3f]">
      {/* =====================================================
          HERO BANNER
      ===================================================== */}

      <section
        className="
    relative
    w-full
    min-h-[68vh]
    overflow-hidden
    bg-[#f8f5ef]
    sm:min-h-[72vh]
  "
      >
        {/* HERO IMAGE */}
        <picture
          className="
      absolute
      inset-0
      block
      h-full
      w-full
    "
        >
          <source media="(max-width: 768px)" srcSet={banners[0].mobileImage} />

          <img
            src={banners[0].desktopImage}
            alt="Zynna Portfolio"
            className="
        block
        h-full
        w-full
        object-cover
        object-center
      "
          />
        </picture>

        {/* BLACK OVERLAY */}
        <div
          className="
      pointer-events-none
      absolute
      inset-0
      bg-black/55
    "
        />

        {/* HERO TEXT */}
        <div
          className="
      absolute
      inset-0
      z-10
      flex
      items-center
      justify-center
      px-6
      text-center
      sm:px-10
    "
        >
          <div className="max-w-[900px]">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[4px] text-white/70 sm:text-xs">
              Zynna Portfolio
            </p>

            <h1 className="font-serif text-[40px] leading-[1.05] text-white sm:text-[55px] lg:text-[72px]">
              Spaces That
              <br />
              Inspire Possibility
            </h1>

            <p className="mx-auto mt-6 max-w-[680px] text-[14px] leading-7 text-white/75 sm:text-[16px]">
              A collection of thoughtfully delivered spaces, bringing together
              design, functionality, and enduring quality across every project.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="w-full bg-white text-[blsck">
        <div className=" px-6 sm:px-8 lg:px-16">
          {/* INTRODUCTION */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 py-20 sm:py-24 lg:py-32 border-b border-black/[0.10]">
            <div className="lg:col-span-7">
              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a] mb-6">
                Zynna Projects
              </p>

              <h1 className="font-serif text-[45px] sm:text-[58px] md:text-[68px] lg:text-[78px] leading-[0.98] tracking-[-0.035em] font-normal text-[#292929]">
                Engineered for Scale.
                <br />
                <span className="italic">Designed for Excellence.</span>
              </h1>

              <div className="w-14 h-px bg-[#7f7466] mt-8 mb-8" />

              <p className="max-w-[700px] text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#66615c]">
                Zynna Projects is the commercial B2B division of the Zynna
                ecosystem, specializing in large-scale institutional and
                contract solutions. It caters to the evolving needs of the
                hospitality, healthcare, and corporate sectors with precision,
                reliability, and design expertise.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden">
                <img
                  src={projects[0].image}
                  alt="Zynna Projects luxury furnishing"
                  className="w-full h-[330px] sm:h-[420px] lg:h-[560px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* =================================================
           WHAT WE DO
          ================================================= */}

          <div className="w-full py-20 sm:py-24 lg:py-32 bg-[#f8f5ef] border-b border-black/[0.10]">
            {/* CONTENT WRAPPER */}
            <div className="w-full px-6 sm:px-8 md:px-10 lg:px-16 xl:px-20">
              <div className="grid grid-cols-1 lg:grid-cols-[0.65fr_1.35fr] gap-10 lg:gap-24 mb-12 lg:mb-16">
                <div>
                  <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a]">
                    What We Do
                  </p>

                  <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[58px] leading-[1.05] text-[#292929] mt-5">
                    Complete
                    <br />
                    furnishing
                    <br />
                    solutions.
                  </h2>
                </div>

                <div className="lg:pt-10">
                  <p className="max-w-[600px] text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#706b65]">
                    End-to-end furnishing solutions for large-format spaces,
                    designed around functionality, refinement and dependable
                    execution.
                  </p>
                </div>
              </div>

              {/* SERVICES GRID */}

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-black/[0.10]">
                {whatWeDo.map((item, index) => (
                  <div
                    key={item}
                    className="group min-h-[170px] sm:min-h-[190px] bg-white border-r border-b border-black/[0.10] p-7 sm:p-8 lg:p-10 flex flex-col justify-between transition-all duration-300 "
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-serif text-[28px] text-[#c5beb5]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="w-7 h-7 rounded-full border border-black/[0.12] flex items-center justify-center text-xs text-[#77716a] transition-transform duration-300 group-hover:rotate-45">
                        ↗
                      </span>
                    </div>

                    <p className="font-serif text-[20px] sm:text-[22px] lg:text-[24px] leading-[1.3] text-[#353535] max-w-[280px]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =================================================
              INDUSTRIES WE SERVE
          ================================================= */}

          <div className="py-20 sm:py-24 lg:py-32 border-b border-black/[0.10]">
            <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-24">
              <div>
                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a]">
                  Industries We Serve
                </p>

                <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[58px] leading-[1.05] text-[#292929] mt-5">
                  Built for
                  <br />
                  demanding
                  <br />
                  environments.
                </h2>
              </div>

              <div>
                <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#706b65] max-w-[650px] mb-10">
                  Solutions tailored for hospitality, healthcare, and corporate
                  environments where performance, aesthetics and consistency
                  matter at every stage.
                </p>

                <div className="border-t border-black/[0.10]">
                  {industriesWeServe.map((item, index) => (
                    <div
                      key={item}
                      className="grid grid-cols-[50px_1fr] sm:grid-cols-[65px_1fr] gap-5 sm:gap-8 py-8 sm:py-10 border-b border-black/[0.10]"
                    >
                      <span className="font-serif text-xl sm:text-2xl text-[#c5beb5]">
                        0{index + 1}
                      </span>

                      <p className="font-serif text-[21px] sm:text-[24px] lg:text-[27px] leading-[1.35] text-[#353535]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
           EXECUTION
     ================================================= */}

          <section className="w-full border-b border-black/[0.10] bg-[#f8f5ef]">
            {/* FULL WIDTH CONTENT */}
            <div className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20 py-20 sm:py-24 lg:py-32">
              {/* SECTION HEADER */}
              <div className="w-full mb-12 sm:mb-14 lg:mb-16">
                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a] mb-5">
                  End-to-End Execution
                </p>

                <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[58px] xl:text-[64px] leading-[1.05] text-[#292929] max-w-[900px]">
                  From concept to completion,
                  <br className="hidden sm:block" />
                  <span className="italic">we manage the entire process.</span>
                </h2>
              </div>

              {/* EXECUTION GRID */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-t border-l border-black/[0.10]">
                {executionSteps.map((step, index) => (
                  <div
                    key={step}
                    className="
            w-full
            min-h-[220px]
            sm:min-h-[240px]
            lg:min-h-[260px]
            bg-white
            border-r
            border-b
            border-black/[0.10]
            p-7
            sm:p-8
            lg:p-10
            flex
            flex-col
            justify-between
            group
            hover:bg-[#eeeae2]
            transition-colors
            duration-300
          "
                  >
                    {/* TOP */}
                    <div className="w-full flex justify-between items-start">
                      <span className="uppercase tracking-[2px] text-[9px] sm:text-[10px] text-[#99928a]">
                        Step
                      </span>

                      <span className="font-serif text-[28px] sm:text-[32px] text-[#c5beb5] leading-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* TITLE */}
                    <h3
                      className="
            font-serif
            text-[24px]
            sm:text-[27px]
            lg:text-[30px]
            xl:text-[32px]
            leading-[1.2]
            text-[#353535]
            max-w-[360px]
          "
                    >
                      {step}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =================================================
              WHY CHOOSE ZYNNA
          ================================================= */}

          <div className="py-20 sm:py-24 lg:py-32 border-b border-black/[0.10]">
            <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-24">
              <div>
                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a]">
                  Why Choose Zynna Projects
                </p>

                <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[58px] leading-[1.05] text-[#292929] mt-5">
                  A partner
                  <br />
                  built around
                  <br />
                  reliability.
                </h2>
              </div>

              <div>
                <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#706b65] max-w-[620px] mb-10">
                  A reliable partner for premium large-scale furnishing
                  execution, combining experience, manufacturing capability,
                  design coordination and attention to detail.
                </p>

                <div className="border-t border-black/[0.10]">
                  {whyChoose.map((item, index) => (
                    <div
                      key={item}
                      className="grid grid-cols-[50px_1fr] sm:grid-cols-[65px_1fr] gap-5 sm:gap-8 items-center py-7 sm:py-8 border-b border-black/[0.10]"
                    >
                      <span className="font-serif text-xl sm:text-2xl text-[#c5beb5]">
                        0{index + 1}
                      </span>

                      <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-7 text-[#4f4b47]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              APPROACH
          ================================================= */}

          <div className="py-20 sm:py-24 lg:py-32 border-b border-black/[0.10] bg-[#f8f5ef]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-4">
                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a]">
                  Our Approach
                </p>

                <div className="w-14 h-px bg-[#7f7466] mt-6" />
              </div>

              <div className="lg:col-span-8">
                <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[56px] leading-[1.06] text-[#292929]">
                  Balancing functionality,
                  <br />
                  refinement, and
                  <br />
                  <span className="italic">long-term performance.</span>
                </h2>

                <p className="mt-8 text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#66615c] max-w-[700px]">
                  At Zynna, every project is guided by a balance of Art & Craft,
                  ensuring that functionality meets refined design. We don’t
                  just supply products—we create environments that elevate user
                  experience.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              SELECTED PROJECTS
          ================================================= */}

          <div className="py-20 sm:py-24 lg:py-32 border-b border-black/[0.10]">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 lg:mb-16">
              <div>
                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a] mb-5">
                  Selected Projects
                </p>

                <h2 className="font-serif text-[40px] sm:text-[50px] lg:text-[60px] leading-[1.05] text-[#292929]">
                  Spaces shaped
                  <br />
                  with <span className="italic">quiet luxury.</span>
                </h2>
              </div>

              <p className="max-w-[350px] text-[13px] sm:text-[15px] leading-7 text-[#77716a]">
                Selected locations showcasing the application of Zynna's
                furnishing expertise across premium residential and commercial
                environments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
              {projects.map((project, index) => (
                <article key={project.title} className="group">
                  <div className="relative overflow-hidden bg-[#e6e2da]">
                    <img
                      src={project.image}
                      alt={`Zynna Projects - ${project.title}`}
                      className="w-full h-[300px] sm:h-[360px] lg:h-[430px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    <div className="absolute top-5 left-5">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#555] font-serif text-sm">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 py-5 border-b border-black/[0.10]">
                    <h3 className="font-serif text-[22px] sm:text-[25px] lg:text-[27px] text-[#353535]">
                      {project.title}
                    </h3>

                    <span className="text-sm text-[#77716a]">↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* =================================================
              PROJECT CAPABILITY
          ================================================= */}

          <div className="py-20 sm:py-24 lg:py-32 border-b border-black/[0.10] bg-[#f8f5ef]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              <div className="lg:col-span-5">
                <div className="bg-white p-3 sm:p-4">
                  <img
                    src={projects[1].image}
                    alt="Zynna commercial project"
                    className="w-full h-[350px] sm:h-[450px] lg:h-[560px] object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-[#99928a] mb-6">
                  Project Capability
                </p>

                <h2 className="font-serif text-[40px] sm:text-[50px] lg:text-[64px] leading-[1.02] text-[#292929]">
                  From detailed
                  <br />
                  consultation to
                  <br />
                  <span className="italic">final installation.</span>
                </h2>

                <div className="w-14 h-px bg-[#7f7466] mt-8 mb-8" />

                <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#66615c] max-w-[620px]">
                  Our integrated execution model allows every stage of a project
                  to be coordinated with precision—from requirement
                  understanding and site measurement to manufacturing, quality
                  checks, delivery and installation.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              CLIENTS INTRO
          ================================================= */}

          <div className="py-10 sm:py-14 lg:py-12">
            <div className="text-center max-w-[750px] mx-auto">
              <p className="uppercase tracking-[3px] text-[40px] sm:text-3xl text-[#99928a]">
                Our Clients
              </p>

              <h2 className="font-serif text-[40px] sm:text-[50px] lg:text-[60px] leading-[1.05] text-[#292929] mt-5">
                Trusted across
                <br />
                <span className="italic">multiple industries.</span>
              </h2>

              <div className="w-14 h-px bg-[#7f7466] mx-auto mt-8 mb-8" />

              <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#706b65]">
                Our project experience spans banks, corporate organisations,
                educational institutions, embassies, hospitals, hotels,
                restaurants and other large-format environments.
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================
            CLIENT LOGOS
        ===================================================== */}

        <section className="border-y border-black/[0.10] px-4 sm:px-5 lg:px-10 py-10 sm:py-10 lg:py-18 bg-[#f8f5ef]">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 border-t border-l border-black/[0.08]">
              {projectLogos.map((logo, index) => (
                <div
                  key={index}
                  className="h-[120px] sm:h-[140px] md:h-[155px] flex items-center justify-center p-5 sm:p-7 border-r border-b border-black/[0.08]  bg-white"
                >
                  <img
                    src={logo}
                    alt={`Zynna client logo ${index + 1}`}
                    className="w-full max-w-[145px] sm:max-w-[165px] md:max-w-[180px] max-h-[75px] object-contain grayscale opacity-65 transition-all duration-500 "
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA
        ===================================================== */}

        <section className="bg-white px-6 sm:px-8 lg:px-16 py-24 sm:py-28 lg:py-36">
          <div className="max-w-[950px] mx-auto text-center">
            <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-[#99928a]">
              Let’s Work Together
            </p>

            <h2 className="font-serif text-[42px] sm:text-[54px] md:text-[64px] lg:text-[76px] leading-[1.02] text-[#292929] mt-6">
              Bring your
              <br />
              <span className="italic">spaces to life.</span>
            </h2>

            <div className="w-14 h-px bg-[#7f7466] mx-auto mt-9 mb-8" />

            <p className="max-w-[700px] mx-auto text-[14px] sm:text-[15px] lg:text-[16px] leading-8 text-[#68625c]">
              Partner with Zynna Projects to bring your spaces to life with
              precision, performance, and premium design.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Portfolio;
