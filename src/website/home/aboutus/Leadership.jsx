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
    <main className="bg-[#faf9f5] text-[#4b4b4b]">

      {/* Hero Banner */}
      <section className="w-full border-b border-[#d3d1ca]">
        <picture>
          <source media="(max-width:768px)" srcSet={mobileBanner} />

          <img
            src={desktopBanner}
            alt="Leadership"
            className="w-full h-[58vh] sm:h-[68vh] md:h-[82vh] object-cover block"
          />
        </picture>
      </section>

      {/* Leadership Section */}
      <section className="bg-[#faf9f5]">

        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-20 md:py-28">

          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">

            <p className="text-[11px] md:text-xs tracking-[0.28em] uppercase text-[#666] mb-6">
              LEADERSHIP
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#454545] leading-tight">
              Our Leadership
            </h1>

            <div className="w-16 h-px bg-[#777] mx-auto mt-8" />

          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border-t border-l border-[#c9c8c2]">

            {leaders.map((leader, index) => (
              <article
                key={index}
                className="group bg-[#faf9f5] border-r border-b border-[#c9c8c2] overflow-hidden transition-colors duration-500 hover:bg-[#f1efe8]"
              >

                {/* Image */}
                <div className="overflow-hidden bg-[#e8e5dc]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-[420px] sm:h-[470px] md:h-[500px] object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>

                {/* Content */}
                <div className="p-7 sm:p-9 md:p-10">

                  {/* Number */}
                  <div className="flex items-center justify-between mb-8">

                    <span className="text-xs tracking-[0.18em] text-[#777]">
                      0{index + 1}
                    </span>

                    <span className="text-lg text-[#777]">
                      →
                    </span>

                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-normal text-[#454545] mb-3">
                    {leader.name}
                  </h3>

                  <p className="text-[11px] md:text-xs uppercase tracking-[0.16em] text-[#777] mb-7">
                    {leader.role}
                  </p>

                  <div className="border-t border-[#d1d0ca] pt-6">

                    <p className="text-sm md:text-[15px] leading-7 text-[#626262]">
                      {expandedCard === index
                        ? leader.description
                        : `${leader.description.slice(0, 150)}${
                            leader.description.length > 150 ? "..." : ""
                          }`}
                    </p>

                    {leader.description.length > 150 && (
                      <button
                        onClick={() =>
                          setExpandedCard(
                            expandedCard === index ? null : index
                          )
                        }
                        className="mt-6 inline-flex items-center gap-3 text-[11px] md:text-xs uppercase tracking-[0.16em] text-[#454545] border-b border-[#777] pb-1 hover:text-[#777] transition-colors duration-300"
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