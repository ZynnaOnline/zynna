import React , { useEffect } from "react";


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

  // ADD THIS ARRAY IN YOUR Project.jsx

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

    <section className="bg-white text-[#1a1a1a] min-h-screen pt-24 md:pt-32 pb-20 md:pb-28">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
        {/* HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start border-b border-[#e8e8e8] pb-14 md:pb-20">
          <div className="lg:col-span-7">
            <p className="uppercase tracking-[0.28em] text-[11px] sm:text-xs text-[#7b7b7b] mb-5">
              Zynna Projects
            </p>

            <h1 className="text-[34px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-light leading-[1.02] tracking-[-0.03em] mb-6">
              Engineered for Scale.
              <br />
              Designed for Excellence.
            </h1>

            <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.9] text-[#4a4a4a] max-w-3xl">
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
              className="w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[520px] object-cover"
            />
          </div>
        </div>

        {/* WHAT WE DO */}
        <div className="mt-16 md:mt-24">
          <div className="max-w-4xl mb-10 md:mb-12">
            <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-4">
              What We Do
            </p>
            <h2 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-light leading-[1.12] tracking-[-0.02em]">
              End-to-end furnishing solutions for large-format spaces.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-8">
            {whatWeDo.map((item, index) => (
              <div key={index} className="min-h-[48px]">
                <p className="text-[16px] md:text-[17px] leading-[1.8] text-[#222]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* INDUSTRIES */}
        <div className="mt-20 md:mt-28 border-t border-[#e5e5e5]"><br/><br/>
          <div className="max-w-4xl mb-10 md:mb-12">
            <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-4">
              Industries We Serve
            </p>
            <h2 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-light leading-[1.12] tracking-[-0.02em]">
              Solutions tailored for hospitality, healthcare, and corporate environments.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {industriesWeServe.map((item, index) => (
              <div key={index}>
                <p className="text-[16px] md:text-[17px] leading-[1.9] text-[#222]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* EXECUTION */}
        <div className="mt-20 md:mt-28 border-t border-[#e5e5e5]"><br/><br/>
          <div className="max-w-4xl mb-10 md:mb-14">
            <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-4">
              End-to-End Execution
            </p>
            <h2 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-light leading-[1.12] tracking-[-0.02em]">
              From concept to completion, we manage the entire process.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-10">
            {executionSteps.map((step, index) => (
              <div key={index} className="pr-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#8d8d8d] block mb-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[16px] md:text-[17px] leading-[1.85] text-[#222]">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* WHY CHOOSE */}
        <div className="mt-20 md:mt-28 border-t border-[#e5e5e5] mb-10"><br/><br/>
          <div className="max-w-4xl mb-10 md:mb-14 ">
            <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-4">
              Why Choose Zynna Projects
            </p>
            <h2 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-light leading-[1.12] tracking-[-0.02em]">
              A reliable partner for premium large-scale furnishing execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-8">
            {whyChoose.map((item, index) => (
              <div key={index} className="flex items-start gap-3 pr-2">
                <span className="mt-[10px] h-[5px] w-[5px] rounded-full bg-black flex-shrink-0" />
                <p className="text-[16px] md:text-[17px] leading-[1.85] text-[#222]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <div className="mt-20 md:mt-28 border-t border-[#e5e5e5]"><br/><br/>
          <div className="mb-10 md:mb-12">
            <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-3">
              Selected Project Presence
            </p>
            <h2 className="text-[30px] sm:text-[34px] md:text-[42px] lg:text-[46px] font-light leading-[1.14] tracking-[-0.02em]">
              Spaces shaped with quiet luxury.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
            {projects.map((project, index) => (
              <div key={index} className="group">
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={`Zynna Projects in ${project.title}`}
                    className="w-full h-[260px] sm:h-[320px] md:h-[340px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="pt-5 border-b border-[#e9e9e9] pb-4">
                  <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-light leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* APPROACH */}
        <div className="mt-20 md:mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-4">
                Our Approach
              </p>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-[32px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-light leading-[1.12] tracking-[-0.02em] mb-6">
                Balancing functionality, refinement, and long-term performance.
              </h2>

              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[1.95] text-[#2a2a2a] max-w-4xl">
                At Zynna, every project is guided by a balance of Art & Craft,
                ensuring that functionality meets refined design. We don’t just
                supply products—we create environments that elevate user experience.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-[#e5e5e5]">
          <p className="uppercase tracking-[0.24em] text-[11px] sm:text-xs text-[#7b7b7b] mb-4">
            Let’s Work Together
          </p>
          <h2 className="text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px] font-light leading-[1.14] tracking-[-0.02em] max-w-5xl">
            Partner with Zynna Projects to bring your spaces to life with precision,
            performance, and premium design.
          </h2>
        </div>
      </div>


  {/* CLEAN LUXURY CLIENT LOGO SECTION */}

<section className="w-full py-20 md:py-28 px-5 md:px-10 lg:px-20 bg-white overflow-hidden">
  
  {/* Heading */}
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
    
    <div>
      <p className="uppercase tracking-[5px] text-[11px] text-neutral-400 mb-5">
        Clients & Collaborations
      </p>

      <h2 className="text-3xl md:text-5xl font-medium leading-[1.05] text-black max-w-[750px]">
        Trusted by leading names across hospitality, corporate, education and luxury spaces.
      </h2>
    </div>

    <p className="text-neutral-500 text-sm md:text-base max-w-[340px] leading-relaxed">
      We create thoughtful spaces and experiences for institutions, hotels, restaurants, embassies and premium brands.
    </p>
  </div>

  {/* Logo Layout */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 md:gap-y-20 gap-x-10 md:gap-x-16 items-center">
    
    {projectLogos.map((logo, index) => (
      <div
        key={index}
        className="group flex items-center justify-center"
      >
        <img
          src={logo}
          alt={`logo-${index}`}
          className="
            w-full
            max-w-[180px]
            md:max-w-[220px]
            object-contain
            grayscale
            opacity-70
            transition-all duration-500
            group-hover:grayscale-0
            group-hover:opacity-100
            group-hover:scale-105
          "
        />
      </div>
    ))}

  </div>
</section>


    </section>
      <div className="w-full flex justify-center bg-white mt-5">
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
        

    </>
  );
};

export default Projects;