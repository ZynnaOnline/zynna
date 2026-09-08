import React, { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Minus,
  MoveUpRight,
} from "lucide-react";

const Leadership = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const desktopBanner =
    "https://res.cloudinary.com/pvxnpawn/image/upload/v1787552358/a_generate_a_image_in_.png";

  const mobileBanner =
    "https://res.cloudinary.com/pvxnpawn/image/upload/v1787552358/a_generate_a_image_in_.png";

  const leaders = [
    {
      number: "01",
      name: "RETEISH SHARMA",
      firstName: "Reteish",
      lastName: "Sharma",
      role: "Founder | Principal Designer | Mentor",
      shortRole: "Founder / Principal Designer / Mentor",
      discipline: "DESIGN • BUSINESS • LEGACY",
      keyword: "VISION",
      image:
        "https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg",

      intro:
        "Designing a legacy where creativity, entrepreneurship and mentorship come together.",

      description:
        "As an NID Alumnus, designer, entrepreneur, and mentor, my journey is rooted in a legacy that began with Deepak Furnishings in 1970. Carrying this heritage forward, I established Zynna with a vision to create a modern, design-led brand specialising in customised luxury window treatments and furnishings. Over the years, my experience in building and growing businesses has also led me towards mentoring and consultancy. Through my specialised programs, including RSM and RSD, I work with individuals, entrepreneurs, and businesses to help them gain clarity, build stronger systems, develop their brands, and transform ideas into sustainable growth. My approach combines design thinking, business experience, practical execution, and mentorship—helping people not only build successful businesses but also create meaningful and lasting legacies. From carrying forward a legacy to creating new opportunities, my journey continues to be about design, business, growth, and empowering others to build their own success stories.",

      quote:
        "From carrying forward a legacy to creating new opportunities, the journey continues to be about design, business, growth and empowering others.",

      expertise: ["Design Thinking", "Entrepreneurship", "Mentorship"],
    },


{
  number: "02",
  name: "RISHABH SHARMA",
  firstName: "Rishabh",
  lastName: "Sharma",
  role: "Chief Marketing Officer",
  shortRole: "CMO / Marketing",
  discipline: "MARKETING • BRAND • GROWTH",
  keyword: "CONNECTION",
  image:
    "https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0005_qigg8f.jpg",

  intro:
    "Building the voice of Zynna and connecting luxury, design, and innovation with audiences across markets.",

  description:
    "As the Chief Marketing Officer at Zynna, I lead the brand's marketing vision, communication, and growth initiatives, helping strengthen Zynna's position in the world of luxury window treatments and premium home furnishings. My focus is on building meaningful connections between the brand, our design philosophy, and the people who experience Zynna. From designer curtains and bespoke window treatments to premium furnishing fabrics and complete soft furnishing solutions, Zynna represents customization, craftsmanship, and exceptional design. I work towards translating these values into impactful brand experiences across digital platforms, strategic partnerships, dealer networks, and customer engagement. With a focus on innovation, market development, and brand building, my goal is to take the Zynna experience to new audiences while strengthening our legacy of creating elegant, distinctive, and personalized spaces.",

  quote:
    "Great marketing doesn't just build a brand—it creates a lasting connection between a vision and the people who believe in it.",

  expertise: ["Marketing", "Brand", "Growth"],
},



    {
      number: "03",
      name: "MEHUL SHARMA",
      firstName: "Mehul",
      lastName: "Sharma",
      role: "Chief Operating Officer | Zynna",
      shortRole: "Chief Operating Officer",
      discipline: "SYSTEMS • PROCESS • GROWTH",
      keyword: "MOMENTUM",
      image:
        "https://res.cloudinary.com/pvxnpawn/image/upload/v1788336723/WhatsApp_Image_2026-09-02_at_13.06.34.jpg",

      intro:
        "Building the systems, processes and operational momentum that move Zynna forward.",

      description:
        "At Zynna, we believe that every space has its own personality, and every window presents an opportunity to create something exceptional. As the Chief Operating Officer, my focus is to ensure that this philosophy is carried through every stage of our journey—from understanding a client's requirement to design, customization, fabrication and final installation. As we continue to grow across residential, hospitality, corporate and international markets, my vision is to build strong and efficient systems while preserving the craftsmanship and personalised approach that have always been at the heart of Zynna. For me, operational excellence is about more than managing processes. It is about ensuring that every idea is executed with precision, every detail is considered, and every client experiences the passion, quality and craftsmanship that define Zynna. At Zynna, we don't simply dress windows—we help create beautiful spaces, one customised solution at a time.",

      quote:
        "We don't simply dress windows—we help create beautiful spaces, one customised solution at a time.",

      expertise: ["Systems", "Process", "Growth"],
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

      <section className="relative min-h-[680px] h-[88vh] max-h-[980px] overflow-hidden bg-[#211718]">

        <picture className="absolute inset-0 h-full w-full">
          <source media="(max-width: 768px)" srcSet={mobileBanner} />

          <img
            src={desktopBanner}
            alt="Zynna Leadership"
            className="h-full w-full object-cover object-center"
          />
        </picture>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/75" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 flex h-full items-end">

          <div className="mx-auto w-full max-w-[1600px] px-6 pb-20 sm:px-10 sm:pb-24 md:px-16 md:pb-28 lg:px-20 xl:px-24">

            <div className="max-w-[1100px]">

              {/* Eyebrow */}
              <div className="mb-7 flex items-center gap-4 md:mb-10">

                <span className="h-px w-10 bg-[#d6b7a5] md:w-16" />

                <span className="text-[9px] uppercase tracking-[0.38em] text-white/75 sm:text-[10px] md:text-xs">
                  The people behind the vision
                </span>

              </div>

              {/* Heading */}
              <h1
                className="
                  font-serif
                  text-[62px]
                  font-normal
                  leading-[0.82]
                  tracking-[-0.055em]
                  text-white
                  sm:text-[82px]
                  md:text-[110px]
                  lg:text-[140px]
                  xl:text-[165px]
                "
              >
                Leadership
              </h1>

              <div className="mt-8 flex flex-col gap-8 sm:mt-10 md:flex-row md:items-end md:justify-between">

                <p className="max-w-[650px] text-[15px] font-light leading-[1.8] text-white/80 sm:text-lg md:text-xl">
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

        {/* Hero Footer */}
        <div className="absolute bottom-6 left-6 right-6 z-20 sm:left-10 sm:right-10 md:bottom-8 md:left-16 md:right-16 lg:left-20 lg:right-20">

          <div className="flex items-end justify-between border-t border-white/20 pt-4">

            <span className="text-[8px] uppercase tracking-[0.32em] text-white/50 sm:text-[9px]">
              ZYNNA / LEADERSHIP
            </span>

            <span className="text-right text-[8px] uppercase tracking-[0.32em] text-white/50 sm:text-[9px]">
              EST. DESIGN • INDIA
            </span>

          </div>

        </div>

      </section>


      {/* =========================================================
          INTRO
      ========================================================= */}

      <section className="border-b border-black/10 bg-[#f8f5ef]">

        <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 md:py-32 lg:px-20 lg:py-36 xl:px-24">

          <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">

            <div>

              <span className="text-[9px] uppercase tracking-[0.34em] text-[#6f232a] sm:text-[10px]">
                01 / Philosophy
              </span>

              <div className="mt-5 h-px w-10 bg-[#6f232a]" />

            </div>

            <div className="max-w-[1100px]">

              <h2
                className="
                  font-serif
                  text-[38px]
                  font-normal
                  leading-[1.06]
                  tracking-[-0.035em]
                  text-[#6f232a]
                  sm:text-[28px]
                  md:text-[30px]
                  lg:text-[36px]
                  xl:text-[42px]
                "
              >
                Great spaces are not created by products alone.
                They are shaped by{" "}
                <span className="italic">people, perspective and purpose.</span>
              </h2>

              <div className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-start md:justify-between">

                <p className="max-w-[720px] text-[14px] leading-[1.9] text-[#5c5c5c] sm:text-[15px] md:text-[16px]">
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
          LEADERSHIP INTRO
      ========================================================= */}

      <section className="bg-white">

        <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 md:py-28 lg:px-20 lg:py-32 xl:px-24">

          <div className="grid gap-10 lg:grid-cols-[1fr_430px] lg:items-end lg:gap-20">

            <div>

              <span className="text-[9px] uppercase tracking-[0.34em] text-[#6f232a] sm:text-[10px]">
                02 / The Leadership
              </span>

              <h2
                className="
                  mt-6
                  font-serif
                  text-[52px]
                  font-normal
                  leading-[0.86]
                  tracking-[-0.05em]
                  text-[#6f232a]
                  sm:text-[55px]
                  md:text-[62px]
                  lg:text-[80px]
                  xl:text-95px]
                "
              >
                Minds behind
                <br />
                <span className="italic">Zynna.</span>
              </h2>

            </div>

            <div>

              <div className="mb-5 h-px w-12 bg-[#6f232a]" />

              <p className="max-w-[410px] text-[14px] leading-[1.9] text-[#666] md:text-[15px]">
                A multidisciplinary leadership team connecting creative
                direction, business intelligence, operational excellence,
                craftsmanship and the ambition to build something lasting.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          LEADERS
      ========================================================= */}

      <section className="border-t border-black/10 bg-white">

        <div className="mx-auto max-w-[1600px]">

          {leaders.map((leader, index) => {

            const isExpanded = expandedCard === index;

            return (
              <article
                key={leader.name}
                className="group border-b border-black/10"
              >

                <div
                  className={`
                    grid
                    lg:grid-cols-2
                    ${index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""}
                  `}
                >

                  {/* =================================================
                      IMAGE PANEL
                  ================================================= */}

                  <div className="relative min-h-[520px] overflow-hidden bg-[#e9e2d9] sm:min-h-[620px] lg:min-h-[760px]">

                    <img
                      src={leader.image}
                      alt={leader.name}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        object-cover
                        object-center
                        transition-transform
                        duration-[1400ms]
                        ease-out
                        group-hover:scale-[1.035]
                      "
                    />

                    {/* Image overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10" />

                    <div className="absolute inset-0 bg-gradient-to-r from-black/15 to-transparent" />

                    {/* Number */}
                    <div className="absolute left-6 top-6 sm:left-9 sm:top-9 md:left-12 md:top-12">

                      <span className="font-serif text-[70px] font-normal leading-none tracking-[-0.05em] text-white/90 sm:text-[85px] md:text-[100px]">
                        {leader.number}
                      </span>

                    </div>

                    {/* Top right */}
                    <div className="absolute right-6 top-7 sm:right-9 sm:top-10 md:right-12">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white">

                        <ArrowUpRight
                          size={16}
                          strokeWidth={1}
                        />

                      </div>

                    </div>

                    {/* Image bottom information */}
                    <div className="absolute bottom-7 left-6 right-6 sm:bottom-9 sm:left-9 sm:right-9 md:bottom-12 md:left-12 md:right-12">

                      <div className="flex items-end justify-between gap-5 border-t border-white/25 pt-4">

                        <div>

                          <span className="block text-[8px] uppercase tracking-[0.28em] text-white/60 sm:text-[9px]">
                            Discipline
                          </span>

                          <span className="mt-2 block max-w-[270px] text-[8px] uppercase tracking-[0.23em] text-white/90 sm:text-[9px]">
                            {leader.discipline}
                          </span>

                        </div>

                        <span className="text-[8px] uppercase tracking-[0.28em] text-white/55 sm:text-[9px]">
                          {leader.number} / 03
                        </span>

                      </div>

                    </div>

                  </div>


                  {/* =================================================
                      CONTENT PANEL
                  ================================================= */}

                  <div className="flex items-center bg-white">

                    <div className="w-full px-7 py-16 sm:px-10 sm:py-20 md:px-14 md:py-24 lg:px-16 xl:px-20 2xl:px-24">

                      {/* Metadata */}
                      <div className="mb-12 flex items-center justify-between border-b border-black/10 pb-5 sm:mb-14">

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
                            text-[53px]
                            font-normal
                            leading-[0.82]
                            tracking-[-0.05em]
                            text-[#6f232a]
                            sm:text-[65px]
                            md:text-[75px]
                            lg:text-[82px]
                            xl:text-[92px]
                          "
                        >
                          {leader.firstName}
                        </h3>

                        <p
                          className="
                            mt-3
                            font-serif
                            text-[27px]
                            italic
                            leading-none
                            tracking-[-0.025em]
                            text-[#6f232a]/50
                            sm:text-[31px]
                            md:text-[35px]
                          "
                        >
                          {leader.lastName}
                        </p>

                      </div>


                      {/* Role */}
                      <div className="mt-9 flex items-center gap-4">

                        <span className="h-px w-10 bg-[#6f232a]" />

                        <span className="text-[9px] uppercase tracking-[0.27em] text-[#555] sm:text-[10px]">
                          {leader.role}
                        </span>

                      </div>


                      {/* Intro */}
                      <div className="mt-10 max-w-[650px]">

                        <p className="font-serif text-[21px] leading-[1.35] text-[#6f232a] sm:text-[24px] md:text-[26px]">
                          {leader.intro}
                        </p>

                      </div>


                      {/* Description */}
                      <div className="mt-9 max-w-[680px] border-t border-black/10 pt-7">

                        <p className="text-[14px] leading-[1.9] text-[#555] sm:text-[15px] md:text-[16px]">

                          {isExpanded
                            ? leader.description
                            : `${leader.description.slice(0, 245)}${
                                leader.description.length > 245
                                  ? "..."
                                  : ""
                              }`}

                        </p>


                        {leader.description.length > 245 && (

                          <button
                            type="button"
                            onClick={() => toggleCard(index)}
                            aria-expanded={isExpanded}
                            className="
                              mt-8
                              inline-flex
                              items-center
                              gap-3
                              text-[#6f232a]
                              transition-all
                              duration-300
                              hover:opacity-65
                            "
                          >

                            <span className="border-b border-[#6f232a]/40 pb-1.5 text-[9px] uppercase tracking-[0.25em] sm:text-[10px]">
                              {isExpanded
                                ? "Read Less"
                                : "Read Full Profile"}
                            </span>

                            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#6f232a]/25">

                              {isExpanded ? (
                                <Minus size={13} strokeWidth={1.2} />
                              ) : (
                                <Plus size={13} strokeWidth={1.2} />
                              )}

                            </span>

                          </button>

                        )}

                      </div>


                      {/* Quote */}
                      <div className="mt-12 max-w-[630px] border-l border-[#6f232a]/30 pl-5 sm:pl-7">

                        <p className="font-serif text-[17px] italic leading-[1.55] text-[#6f232a]/75 sm:text-[19px]">
                          “{leader.quote}”
                        </p>

                      </div>


                      {/* Expertise */}
                      <div className="mt-12">

                        <span className="text-[8px] uppercase tracking-[0.3em] text-[#999]">
                          Focus Areas
                        </span>

                        <div className="mt-4 flex flex-wrap gap-2">

                          {leader.expertise.map((item) => (

                            <span
                              key={item}
                              className="
                                border
                                border-black/10
                                px-3
                                py-2
                                text-[8px]
                                uppercase
                                tracking-[0.2em]
                                text-[#666]
                                sm:px-4
                              "
                            >
                              {item}
                            </span>

                          ))}

                        </div>

                      </div>


                      {/* Footer */}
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

                </div>

              </article>
            );
          })}

        </div>

      </section>

    
{/* =========================================================
    LEADERSHIP MODEL
========================================================= */}

<section className="bg-white">

  <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 sm:py-28 md:px-16 md:py-36 lg:px-20 lg:py-40 xl:px-24">

    <div className="grid gap-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">

      {/* =====================================================
          SECTION LABEL
      ===================================================== */}

      <div>

        <span className="text-[9px] uppercase tracking-[0.34em] text-[#6f232a] sm:text-[10px]">
          03 / Our Approach
        </span>

        <div className="mt-5 h-px w-10 bg-[#6f232a]" />

      </div>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div>

        {/* Heading */}

        <div className="max-w-[1050px]">

          <h2
            className="
              font-serif
              text-[47px]
              font-normal
              leading-[0.92]
              tracking-[-0.045em]
              text-[#6f232a]
              sm:text-[55px]
              md:text-[68px]
              lg:text-[82px]
              xl:text-[96px]
            "
          >
            Leadership is
            <br />

            <span className="italic text-[#6f232a]/55">
              an operating system.
            </span>
          </h2>

        </div>


        {/* =================================================
            LEADERSHIP PRINCIPLES
        ================================================= */}

        <div className="mt-16 grid border-t border-black/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">

          {[
            {
              number: "01",
              title: "THINK",
              text:
                "Question convention. Observe deeply. Design with intent.",
            },
            {
              number: "02",
              title: "BUILD",
              text:
                "Turn ideas into systems, experiences and measurable outcomes.",
            },
            {
              number: "03",
              title: "LEAD",
              text:
                "Create clarity, empower people and move with conviction.",
            },
            {
              number: "04",
              title: "EVOLVE",
              text:
                "Stay curious, adapt continuously and keep raising the standard.",
            },
          ].map((item, index) => (

            <div
              key={item.number}
              className={`
                border-b
                border-black/10
                py-9

                sm:px-7
                sm:py-10

                lg:border-b-0
                lg:border-r
                lg:px-7
                lg:py-8

                ${index === 0 ? "lg:pl-0" : ""}

                ${index === 3 ? "lg:border-r-0 lg:pr-0" : ""}
              `}
            >

              {/* Number */}

              <span className="font-serif text-[27px] leading-none text-[#6f232a]/35">
                {item.number}
              </span>


              {/* Title */}

              <h4
                className="
                  mt-10
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-[#6f232a]
                  sm:text-[11px]
                "
              >
                {item.title}
              </h4>


              {/* Divider */}

              <div className="mt-5 h-px w-8 bg-[#6f232a]/35" />


              {/* Description */}

              <p
                className="
                  mt-5
                  max-w-[270px]
                  text-[13px]
                  leading-[1.85]
                  text-[#666]
                  sm:text-[14px]
                "
              >
                {item.text}
              </p>

            </div>

          ))}

        </div>


        {/* =================================================
            BOTTOM STATEMENT
        ================================================= */}

        <div className="mt-16 border-t border-black/10 pt-8 md:mt-20">

          <p
            className="
              max-w-[850px]
              font-serif
              text-[20px]
              leading-[1.45]
              tracking-[-0.015em]
              text-[#6f232a]/75
              sm:text-[23px]
              md:text-[27px]
            "
          >
            The strongest leadership does not simply direct the future.
            It creates the clarity, culture and systems that allow people
            to build it together.
          </p>

        </div>

      </div>

    </div>

  </div>

</section>

    </main>
  );
};

export default Leadership;