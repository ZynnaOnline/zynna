import React, { useState } from "react";

const Leadership = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const desktopBanner =
    "https://res.cloudinary.com/pvxnpawn/image/upload/v1787552358/a_generate_a_image_in_.png";

  const mobileBanner =
    "https://res.cloudinary.com/pvxnpawn/image/upload/v1787552358/a_generate_a_image_in_.png";

  const leaders = [
    {
      image:
        "https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg",
      number: "01",
      name: "RETEISH SHARMA",
      firstName: "Reteish",
      role: "Principal Designer",
      discipline: "DESIGN • VISION • CULTURE",
      keyword: "VISION",
      description:
        "During my brief design studies at NID, I visualized a platform where I could bring to my clients, the best that the world offers, integrated with Indian aesthetics, purity and culture. It is the perfect time to give the Indian customer the best in terms of taste and sensibilities. And what could be better than choosing window treatment as a platform to do so. After all, it is our home, where the heart sows the seeds of a perfect life.",
    },
    {
      image:
        "https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0005_qigg8f.jpg",
      number: "02",
      name: "RISHABH SHARMA",
      firstName: "Rishabh",
      role: "Director of Operations",
      discipline: "STRATEGY • OPERATIONS • EXPERIENCE",
      keyword: "EXECUTION",
      description:
        "As the CEO of Zynna, I'm honored to lead our team in providing top-notch designer window dressing solutions and home furnishing fabrics through our extensive dealership network. At Zynna we are passionate about transforming spaces into stunning showcases of style and elegance. Our commitment to quality, innovation, and exceptional customer service drives everything we do. We take pride in exceeding our clients' expectations and setting new benchmarks in the industry. With Zynna, you are not just getting products; you're getting a partner dedicated to enhancing your living spaces.",
    },
    {
      image:
        "https://res.cloudinary.com/pvxnpawn/image/upload/v1788336723/WhatsApp_Image_2026-09-02_at_13.06.34.jpg",
      number: "03",
      name: "MEHUL SHARMA",
      firstName: "Mehul",
      role: "Chief Operating Officer",
      discipline: "SYSTEMS • PROCESS • GROWTH",
      keyword: "MOMENTUM",
      description:
        "Driving operational excellence, strategic execution and sustainable growth through strong systems, efficient processes and effective leadership.",
    },
  ];

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <main className="w-full overflow-hidden bg-[#f8f5ef] text-[#292929]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative min-h-[72vh] md:min-h-[82vh] overflow-hidden bg-[#211718]">

        <picture className="absolute inset-0 block h-full w-full">
          <source media="(max-width: 768px)" srcSet={mobileBanner} />

          <img
            src={desktopBanner}
            alt="Zynna Leadership"
            className="
              block
              h-full
              w-full
              object-cover
              object-center
            "
          />
        </picture>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />

        {/* Hero content */}
        <div className="relative z-10 flex min-h-[72vh] md:min-h-[82vh] items-center">

          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-10 md:px-16 lg:px-20">

            <div className="max-w-[1100px]">

              {/* Eyebrow */}
              <div className="mb-7 flex items-center gap-4 md:mb-9">

                <span className="h-px w-10 bg-[#d6b7a5] md:w-14" />

                <p className="text-[9px] uppercase tracking-[0.35em] text-white/80 sm:text-[10px] md:text-xs">
                  The people behind the vision
                </p>

              </div>

              {/* Main heading */}
              <h1
                className="
                  font-serif
                  text-[58px]
                  font-normal
                  leading-[0.9]
                  tracking-[-0.045em]
                  text-white
                  sm:text-[78px]
                  md:text-[105px]
                  lg:text-[135px]
                  xl:text-[155px]
                "
              >
                Leadership
              </h1>

              {/* Hero bottom content */}
              <div className="mt-9 max-w-[700px] md:mt-12">

                <p
                  className="
                    text-base
                    font-light
                    leading-[1.7]
                    text-white/85
                    sm:text-lg
                    md:text-xl
                  "
                >
                  Where design meets direction.
                  <br />
                  Where ideas become systems,
                  <br className="hidden sm:block" />
                  and ambition becomes architecture.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom metadata */}
        <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-10 md:right-10 lg:left-20 lg:right-20">

          <div className="flex items-end justify-between border-t border-white/20 pt-4">

            <span className="text-[8px] uppercase tracking-[0.3em] text-white/50 sm:text-[9px]">
              ZYNNA / LEADERSHIP
            </span>

            <span className="text-[8px] uppercase tracking-[0.3em] text-white/50 sm:text-[9px]">
              EST. DESIGN • INDIA
            </span>

          </div>

        </div>

      </section>


      {/* =========================================================
          INTRODUCTION
      ========================================================= */}

      <section className="border-b border-black/10 bg-[#f8f5ef]">

        <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 md:py-32 lg:px-20 lg:py-36">

          <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">

            {/* Section label */}
            <div>

              <span className="text-[9px] uppercase tracking-[0.32em] text-[#6f232a] sm:text-[10px]">
                01 / Philosophy
              </span>

              <div className="mt-5 h-px w-10 bg-[#6f232a]" />

            </div>

            {/* Main statement */}
            <div className="max-w-[1000px]">

              <h2
                className="
                  font-serif
                  text-[37px]
                  font-normal
                  leading-[1.08]
                  tracking-[-0.025em]
                  text-[#6f232a]
                  sm:text-[45px]
                  md:text-[57px]
                  lg:text-[68px]
                "
              >
                Great spaces are not created by products alone. They are
                shaped by{" "}
                <span className="italic">
                  people, perspective and purpose.
                </span>
              </h2>

              <div className="mt-10 max-w-[700px] md:mt-12">

                <p className="text-[14px] leading-[1.85] text-[#5c5c5c] sm:text-[15px] md:text-[16px]">
                  At Zynna, leadership is more than a title. It is the
                  discipline of turning a point of view into a shared
                  direction — combining design intelligence, operational
                  precision and a deep understanding of how people experience
                  space.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          LEADERSHIP HEADER
      ========================================================= */}

      <section className="bg-white">

        <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 md:py-32 lg:px-20">

          <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-20">

            <div>

              <span className="text-[9px] uppercase tracking-[0.32em] text-[#6f232a] sm:text-[10px]">
                02 / The Leadership
              </span>

              <h2
                className="
                  mt-6
                  font-serif
                  text-[50px]
                  font-normal
                  leading-[0.92]
                  tracking-[-0.04em]
                  text-[#6f232a]
                  sm:text-[62px]
                  md:text-[78px]
                  lg:text-[94px]
                "
              >
                Minds behind
                <br />
                <span className="italic">Zynna.</span>
              </h2>

            </div>

            <p className="max-w-[390px] text-[14px] leading-[1.85] text-[#666] md:text-[15px]">
              A multidisciplinary leadership team connecting creative
              direction, business intelligence and operational excellence.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================================
          LEADERSHIP PROFILES
      ========================================================= */}

      <section className="border-t border-black/10 bg-white">

        <div className="mx-auto max-w-[1500px]">

          {leaders.map((leader, index) => {

            const isExpanded = expandedCard === index;

            return (
              <article
                key={leader.name}
                className="
                  grid
                  border-b
                  border-black/10
                  lg:min-h-[720px]
                  lg:grid-cols-2
                "
              >

                {/* =================================================
                    IMAGE
                ================================================= */}

                <div
                  className={`
                    relative
                    min-h-[500px]
                    overflow-hidden
                    bg-[#eee8df]
                    sm:min-h-[600px]
                    lg:min-h-[720px]
                    ${index % 2 !== 0 ? "lg:order-2" : ""}
                  `}
                >

                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                      object-center
                      transition-transform
                      duration-1000
                      ease-out
                      hover:scale-[1.035]
                    "
                  />

                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

                  {/* Number */}
                  <div className="absolute left-6 top-6 sm:left-9 sm:top-9 md:left-12 md:top-12">

                    <span className="font-serif text-5xl font-normal text-white/90 sm:text-6xl md:text-7xl">
                      {leader.number}
                    </span>

                  </div>

                  {/* Bottom metadata */}
                  <div className="absolute bottom-6 left-6 right-6 sm:bottom-9 sm:left-9 sm:right-9 md:bottom-12 md:left-12 md:right-12">

                    <div className="flex items-end justify-between gap-6 border-t border-white/25 pt-4">

                      <span className="max-w-[250px] text-[8px] uppercase tracking-[0.25em] text-white/85 sm:text-[9px]">
                        {leader.discipline}
                      </span>

                      <span className="text-[8px] uppercase tracking-[0.25em] text-white/60 sm:text-[9px]">
                        {leader.number} / 03
                      </span>

                    </div>

                  </div>

                </div>


                {/* =================================================
                    CONTENT
                ================================================= */}

                <div
                  className={`
                    flex
                    items-center
                    bg-white
                    ${index % 2 !== 0 ? "lg:order-1" : ""}
                  `}
                >

                  <div className="w-full px-7 py-14 sm:px-10 sm:py-16 md:px-14 md:py-20 lg:px-16 xl:px-20">

                    {/* Header metadata */}

                    <div className="mb-12 flex items-center justify-between border-b border-black/10 pb-5">

                      <span className="text-[8px] uppercase tracking-[0.3em] text-[#999] sm:text-[9px]">
                        Executive Profile
                      </span>

                      <span className="text-[8px] uppercase tracking-[0.3em] text-[#6f232a] sm:text-[9px]">
                        {leader.keyword}
                      </span>

                    </div>


                    {/* Name */}

                    <div>

                      <h3
                        className="
                          font-serif
                          text-[46px]
                          font-normal
                          leading-[0.9]
                          tracking-[-0.04em]
                          text-[#6f232a]
                          sm:text-[55px]
                          md:text-[64px]
                          lg:text-[70px]
                        "
                      >
                        {leader.firstName}
                      </h3>

                      <p
                        className="
                          mt-2
                          font-serif
                          text-[22px]
                          italic
                          leading-none
                          text-[#6f232a]/55
                          sm:text-[26px]
                          md:text-[29px]
                        "
                      >
                        {leader.name
                          .replace(leader.firstName, "")
                          .trim()}
                      </p>

                    </div>


                    {/* Role */}

                    <div className="mt-9 flex items-center gap-4">

                      <span className="h-px w-9 bg-[#6f232a]" />

                      <span className="text-[9px] uppercase tracking-[0.25em] text-[#555] sm:text-[10px]">
                        {leader.role}
                      </span>

                    </div>


                    {/* Description */}

                    <div className="mt-10 max-w-[610px] border-t border-black/10 pt-7">

                      <p
                        className="
                          text-[14px]
                          leading-[1.85]
                          text-[#555]
                          sm:text-[15px]
                          md:text-[16px]
                        "
                      >
                        {isExpanded
                          ? leader.description
                          : `${leader.description.slice(0, 190)}${
                              leader.description.length > 190
                                ? "..."
                                : ""
                            }`}
                      </p>


                      {leader.description.length > 190 && (

                        <button
                          type="button"
                          onClick={() => toggleCard(index)}
                          aria-expanded={isExpanded}
                          className="
                            mt-7
                            inline-flex
                            items-center
                            gap-3
                            text-[9px]
                            uppercase
                            tracking-[0.25em]
                            text-[#6f232a]
                            transition-opacity
                            duration-300
                            hover:opacity-70
                            sm:text-[10px]
                          "
                        >

                          <span className="border-b border-[#6f232a]/40 pb-1.5">
                            {isExpanded
                              ? "Read Less"
                              : "Read Full Profile"}
                          </span>

                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#6f232a]/30 text-xs">

                            {isExpanded ? "↑" : "↗"}

                          </span>

                        </button>

                      )}

                    </div>


                    {/* Footer metadata */}

                    <div className="mt-14 flex items-center justify-between border-t border-black/10 pt-5">

                      <span className="text-[8px] uppercase tracking-[0.28em] text-[#aaa] sm:text-[9px]">
                        Zynna Leadership System
                      </span>

                      <span className="text-[8px] uppercase tracking-[0.28em] text-[#6f232a] sm:text-[9px]">
                        {leader.number} / 03
                      </span>

                    </div>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </section>


      {/* =========================================================
          APPROACH
      ========================================================= */}

      <section className="bg-[#f8f5ef]">

        <div className="mx-auto max-w-[1500px] px-6 py-24 sm:px-10 sm:py-28 md:px-16 md:py-36 lg:px-20">

          <div className="grid gap-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">

            {/* Label */}

            <div>

              <span className="text-[9px] uppercase tracking-[0.32em] text-[#6f232a] sm:text-[10px]">
                03 / Our Approach
              </span>

              <div className="mt-5 h-px w-10 bg-[#6f232a]" />

            </div>


            {/* Content */}

            <div>

              <h2
                className="
                  font-serif
                  text-[45px]
                  font-normal
                  leading-[0.96]
                  tracking-[-0.04em]
                  text-[#6f232a]
                  sm:text-[55px]
                  md:text-[68px]
                  lg:text-[82px]
                "
              >
                Leadership is
                <br />
                <span className="italic">
                  an operating system.
                </span>
              </h2>


              <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-16">

                {[
                  {
                    number: "01",
                    title: "THINK",
                    text: "Question convention. Observe deeply. Design with intent.",
                  },
                  {
                    number: "02",
                    title: "BUILD",
                    text: "Turn ideas into systems, experiences and measurable outcomes.",
                  },
                  {
                    number: "03",
                    title: "LEAD",
                    text: "Create clarity, empower people and move with conviction.",
                  },
                  {
                    number: "04",
                    title: "EVOLVE",
                    text: "Stay curious, adapt continuously and keep raising the standard.",
                  },
                ].map((item) => (

                  <div
                    key={item.number}
                    className="border-t border-black/15 pt-6"
                  >

                    <div className="flex items-center justify-between">

                      <span className="text-[9px] tracking-[0.25em] text-[#999]">
                        {item.number}
                      </span>

                      <span className="text-[9px] tracking-[0.25em] text-[#6f232a]">
                        ZYNNA
                      </span>

                    </div>

                    <h4 className="mt-7 text-[11px] tracking-[0.25em] text-[#6f232a]">
                      {item.title}
                    </h4>

                    <p className="mt-4 max-w-[380px] text-[13px] leading-[1.8] text-[#666] sm:text-[14px]">
                      {item.text}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Leadership;

