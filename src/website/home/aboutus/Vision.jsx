import React from "react";

const Vision = () => {
  const pillars = [
    "Zynna Curtains",
    "Zynna Textiles",
    "Zynna Projects",
    "Zynna Home",
    "Zynna Affiliate",
  ];

  return (
    <div className="bg-[#faf9f5] min-h-screen text-[#4b4b4b]">

      {/* The Vision */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="mb-10">

          <p className="uppercase tracking-[4px] text-[#666] text-xs md:text-sm font-normal">
            The Vision
          </p>

          <div className="w-16 h-px bg-[#777] mt-5"></div>
        </div>

        <div className="space-y-8 text-[#5e5e5e] leading-8 text-base md:text-lg max-w-6xl">

          <p>
            <span className="font-medium text-[#454545]">
              Shaping the Future of Beautiful Living
            </span>
            <br />
            Since <span className="font-medium">1970</span>, Zynna has pursued one
            clear vision—to transform spaces through exceptional fabrics, expert
            craftsmanship, and uncompromising quality. What began as a
            family-owned heritage furnishing store has evolved into a complete
            luxury furnishing network serving homes, hospitality, commercial
            projects, and design professionals.
          </p>

          <p>
            Today, every stage of the journey is managed in-house—from sourcing
            exclusive fabrics across the world and creating bespoke window
            treatments to executing large-scale commercial projects and curating
            premium home décor collections. This integrated approach allows us to
            maintain complete control over quality, precision, and consistency in
            every project.
          </p>

          <p>
            For us, luxury is never about following temporary trends. It is about
            creating timeless furnishings that combine beauty, functionality, and
            durability—pieces designed to enrich spaces and remain relevant for
            generations.
          </p>

          <p>
            Looking ahead, Zynna is committed to shaping the future of the
            furnishing industry through contemporary design, responsible growth,
            and continuous innovation while preserving the traditional
            craftsmanship that defines our heritage. Our ambition is to expand our
            global presence and remain the preferred choice for homeowners,
            architects, interior designers, developers, and luxury hospitality
            brands seeking lasting comfort, elegance, and character.
          </p>

        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-y border-[#d1d0ca] bg-[#f5f3ed]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-32">

          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16">

              {/* Left Side */}
              <div className="md:w-1/3">

                <p className="uppercase tracking-[6px] text-xl md:text-4xl text-[#555] font-normal">
                  Our Vision
                </p>

                <div className="w-16 h-px bg-[#777] mt-5"></div>

              </div>

              {/* Right Side */}
              <div className="md:w-3/2">

                <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-normal text-[#454545] leading-tight">
                  Shaping the Future of Premium Furnishing
                </h1>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Vision Statement */}
      <section className="pb-16 md:pb-24 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">

          <div className="bg-[#f5f3ed] border border-[#d1d0ca] p-8 md:p-14 rounded-none">

            <p className="text-lg md:text-xl leading-9 text-[#555] mb-8">
              At <span className="font-medium text-[#454545]">Zynna</span>,
              our vision is to redefine premium furnishing by building a trusted
              ecosystem rooted in craftsmanship, quality, innovation, and
              timeless design.
            </p>

            <p className="text-base md:text-lg leading-8 text-[#5e5e5e] mb-8">
              With a legacy that began in{" "}
              <span className="font-medium">1970</span> through
              <span className="font-medium"> Deepak Furnishings</span>, we
              aspire to go beyond products and create furnishing solutions that
              enhance lifestyles, support businesses, and strengthen
              partnerships.
            </p>

            <p className="text-base md:text-lg leading-8 text-[#5e5e5e]">
              Through our five specialised verticals, we aim to deliver
              excellence across homes, hospitality, commercial spaces, and
              industry networks while continuously expanding our reach across
              India and beyond.
            </p>

          </div>
        </div>
      </section>
            {/* Five Verticals */}
      <section className="py-10 md:py-20 bg-[#faf9f5] border-t border-[#d1d0ca]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">

          <div className="text-center mb-14">

            <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#454545]">
              Our Five Verticals
            </h2>

            <div className="w-16 h-px bg-[#777] mx-auto mt-7"></div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border-t border-l border-[#c9c8c2]">

            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="border-r border-b border-[#c9c8c2] p-6 md:p-8 text-center hover:bg-[#f1efe8] transition-colors duration-300 bg-[#faf9f5] min-h-[130px] flex items-center justify-center"
              >

                <div>

                  <p className="text-[10px] tracking-[0.18em] text-[#777] mb-4">
                    0{index + 1}
                  </p>

                  <h3 className="font-serif text-lg md:text-xl font-normal text-[#454545]">
                    {pillar}
                  </h3>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-[#f5f3ed] border-y border-[#d1d0ca]">

        <div className="max-w-6xl mx-auto px-6 md:px-10">

          <div className="text-center mb-14">

            <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#454545]">
              What Drives Us
            </h2>

            <div className="w-16 h-px bg-[#777] mx-auto mt-7"></div>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[#c9c8c2]">

            <div className="bg-[#faf9f5] p-8 border-r border-b border-[#c9c8c2] min-h-[240px]">

              <p className="text-[10px] tracking-[0.18em] text-[#777] mb-8">
                01
              </p>

              <h3 className="font-serif text-xl text-[#454545] mb-5">
                Craftsmanship
              </h3>

              <p className="text-[#666] leading-7 text-sm md:text-[15px]">
                Honouring decades of expertise and attention to detail in every
                solution we create.
              </p>

            </div>

            <div className="bg-[#faf9f5] p-8 border-r border-b border-[#c9c8c2] min-h-[240px]">

              <p className="text-[10px] tracking-[0.18em] text-[#777] mb-8">
                02
              </p>

              <h3 className="font-serif text-xl text-[#454545] mb-5">
                Quality
              </h3>

              <p className="text-[#666] leading-7 text-sm md:text-[15px]">
                Delivering premium products and experiences built to exceed
                expectations.
              </p>

            </div>
                        <div className="bg-[#faf9f5] p-8 border-r border-b border-[#c9c8c2] min-h-[240px]">

              <p className="text-[10px] tracking-[0.18em] text-[#777] mb-8">
                03
              </p>

              <h3 className="font-serif text-xl text-[#454545] mb-5">
                Innovation
              </h3>

              <p className="text-[#666] leading-7 text-sm md:text-[15px]">
                Continuously evolving to meet modern furnishing needs and future
                opportunities.
              </p>

            </div>

            <div className="bg-[#faf9f5] p-8 border-r border-b border-[#c9c8c2] min-h-[240px]">

              <p className="text-[10px] tracking-[0.18em] text-[#777] mb-8">
                04
              </p>

              <h3 className="font-serif text-xl text-[#454545] mb-5">
                Growth
              </h3>

              <p className="text-[#666] leading-7 text-sm md:text-[15px]">
                Expanding our presence while building lasting relationships and
                stronger partnerships.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 md:py-32 bg-[#faf9f5]">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="font-serif text-4xl md:text-6xl font-normal text-[#454545] leading-tight mb-8">
            Building Furnishing
            <br />
            Excellence for Tomorrow
          </h2>

          <div className="w-16 h-px bg-[#777] mx-auto mb-9"></div>

          <p className="text-[#626262] text-base md:text-lg leading-8 max-w-3xl mx-auto">
            As we continue to grow, our vision remains clear — to become the
            most trusted premium furnishing ecosystem, connecting craftsmanship,
            innovation, and design to create meaningful spaces across India and
            beyond.
          </p>

        </div>
      </section>

    </div>
  );
};

export default Vision;