import React, { useState } from "react";

const Leadership = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const desktopBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781083917/WhatsApp_Image_2026-06-10_at_14.56.45_vhnqpz.jpg";

  const mobileBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781083912/WhatsApp_Image_2026-06-10_at_14.56.44_lukpnt.jpg";

  const leaders = [
    {
      image:
        "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782130884/New_Zynna_Brochure_2_page-0004_wzagvk.jpg",
      name: "RETEISH SHARMA",
      role: "PRINCIPAL DESIGNER",
      description:
        "During my brief design studies at NID, I visualized a platform where I could bring to my clients, the best that the world offers, integrated with Indian aesthetics, purity and culture. It is the perfect time to give the Indian customer the best in terms of taste and sensibilities. And what could be better than choosing window treatment as a platform to do so. After all, it is our home, where the heart sows the seeds of a perfect life.",
    },
    {
      image:
        "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782130884/New_Zynna_Brochure_2_page-0005_qigg8f.jpg",
      name: "RISHABH SHARMA",
      role: "DIRECTOR OF OPERATIONS",
      description:
        "As the CEO of Zynna, I'm honored to lead our team in providing top-notch designer window dressing solutions and home furnishing fabrics through our extensive dealership network. At Zynna we are passionate about transforming spaces into stunning showcases of style and elegance. Our commitment to quality, innovation, and exceptional customer service drives everything we do. We take pride in exceeding our clients' expectations and setting new benchmarks in the industry. With Zynna, you are not just getting products; you're getting a partner dedicated to enhancing your living spaces.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
      name: "Mr. Karan Singh",
      role: "Managing Director",
      description:
        "Focused on innovation, growth and creating future-ready communities that blend modern infrastructure with natural surroundings.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white text-[#292929]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section
        className="
          relative
          w-full
          min-h-[68vh]
          sm:min-h-[72vh]
          overflow-hidden
          bg-[#f8f5ef]
        "
      >
        <picture className="absolute inset-0 block w-full h-full">

          <source
            media="(max-width:768px)"
            srcSet={mobileBanner}
          />

          <img
            src={desktopBanner}
            alt="Leadership"
            className="
              block
              w-full
              h-full
              object-cover
              object-center
            "
          />

        </picture>

        {/* Soft Overlay */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        {/* Hero Label */}
        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            w-full
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            pb-8
            sm:pb-10
            lg:pb-14
          "
        >
          <div className="max-w-[1400px] mx-auto">


          </div>
        </div>
      </section>

      {/* =========================================================
          LEADERSHIP INTRO
      ========================================================= */}

      <section
        className="
          w-full
          bg-white
          border-b
          border-black/[0.08]
        "
      >
        <div
          className="
            max-w-[1400px]
            mx-auto
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            py-20
            sm:py-24
            lg:py-32
          "
        >

          <div
            className="
              max-w-[1000px]
              mx-auto
              text-center
            "
          >

            <p
              className="
                uppercase
                tracking-[0.28em]
                text-[10px]
                sm:text-[11px]
                text-[#6f232a]
                mb-6
              "
            >
              LEADERSHIP
            </p>

            <div className="w-14 h-px bg-[#6f232a] mx-auto mb-8" />

            <h1
              className="
                font-serif
                text-[40px]
                sm:text-[48px]
                md:text-[60px]
                lg:text-[70px]
                font-normal
                leading-[1.05]
                tracking-[-0.025em]
                text-[#6f232a]
              "
            >
              Our Leadership
            </h1>

          </div>

        </div>
      </section>

      {/* =========================================================
          LEADERS GRID
      ========================================================= */}

      <section
        className="
          w-full
          bg-[#f8f5ef]
          border-b
          border-black/[0.08]
        "
      >
        <div
          className="
            max-w-[1400px]
            mx-auto
            px-6
            sm:px-8
            md:px-12
            lg:px-16
            py-20
            sm:py-24
            lg:py-32
          "
        >

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-3
              border-t
              border-l
              border-black/[0.10]
            "
          >

            {leaders.map((leader, index) => (
              <article
                key={index}
                className="
                  group
                  bg-white
                  border-r
                  border-b
                  border-black/[0.10]
                  overflow-hidden
                  transition-all
                  duration-500
                  hover:bg-[#f8f5ef]
                "
              >

                {/* =================================================
                    IMAGE
                ================================================= */}

                <div
                  className="
                    relative
                    overflow-hidden
                    bg-[#f8f5ef]
                  "
                >

                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="
                      w-full
                      h-[430px]
                      sm:h-[480px]
                      md:h-[500px]
                      lg:h-[520px]
                      object-cover
                      object-center
                      block
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.025]
                    "
                  />

                </div>

                {/* =================================================
                    CARD CONTENT
                ================================================= */}

                <div
                  className="
                    p-7
                    sm:p-9
                    md:p-10
                    lg:p-11
                  "
                >

                  {/* TOP ROW */}

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      mb-9
                    "
                  >

                    <span
                      className="
                        uppercase
                        tracking-[0.2em]
                        text-[10px]
                        text-[#8b7d76]
                      "
                    >
                      0{index + 1}
                    </span>

                    <span
                      className="
                        w-9
                        h-9
                        rounded-full
                        border
                        border-[#6f232a]/30
                        flex
                        items-center
                        justify-center
                        text-[#6f232a]
                        text-sm
                        transition-all
                        duration-500
                        group-hover:translate-x-1
                      "
                    >
                      →
                    </span>

                  </div>

                  {/* NAME */}

                  <h3
                    className="
                      font-serif
                      text-[25px]
                      sm:text-[27px]
                      md:text-[30px]
                      lg:text-[32px]
                      font-normal
                      leading-[1.1]
                      tracking-[-0.015em]
                      text-[#6f232a]
                      mb-3
                    "
                  >
                    {leader.name}
                  </h3>

                  {/* ROLE */}

                  <p
                    className="
                      text-[10px]
                      sm:text-[11px]
                      md:text-xs
                      uppercase
                      tracking-[0.18em]
                      text-[#777]
                      mb-7
                    "
                  >
                    {leader.role}
                  </p>

                  {/* DESCRIPTION */}

                  <div className="border-t border-black/[0.10] pt-6">

                    <p
                      className="
                        text-[14px]
                        sm:text-[15px]
                        leading-[1.85]
                        text-[#555]
                      "
                    >
                      {expandedCard === index
                        ? leader.description
                        : `${leader.description.slice(0, 150)}${
                            leader.description.length > 150
                              ? "..."
                              : ""
                          }`}
                    </p>

                    {leader.description.length > 150 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCard(
                            expandedCard === index ? null : index
                          )
                        }
                        className="
                          mt-7
                          inline-flex
                          items-center
                          gap-3
                          text-[10px]
                          sm:text-[11px]
                          uppercase
                          tracking-[0.18em]
                          text-[#6f232a]
                          border-b
                          border-[#6f232a]/50
                          pb-1.5
                          hover:border-[#6f232a]
                          transition-all
                          duration-300
                        "
                      >
                        {expandedCard === index
                          ? "Read Less"
                          : "Read More"}

                        <span className="text-sm">
                          {expandedCard === index ? "↑" : "→"}
                        </span>
                      </button>
                    )}

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>
   

    </main>
  );
};

export default Leadership;