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
    <div className="bg-white min-h-screen">

      {/* The Vision */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-10">

          <p className="uppercase tracking-[4px] text-[#6f232a] text-sm font-medium">
            The Vision
          </p>

          <div className="w-20 h-[2px] bg-[#6f232a] mt-4"></div>
        </div>

        <div className="space-y-8 text-gray-700 leading-8 text-base md:text-lg">
          <p>
            <span className="font-semibold text-[#6f232a]">
              Shaping the Future of Beautiful Living
            </span>
            <br />
            Since <span className="font-semibold">1970</span>, Zynna has pursued one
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
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-32">

          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16">

              {/* Left Side */}
              <div className="md:w-1/3">
                <p className="uppercase tracking-[6px] text-xl md:text-4xl text-[#6f232a] font-medium">
                  Our Vision
                </p>

                <div className="w-20 h-[2px] bg-[#6f232a] mt-4"></div>
              </div>

              {/* Right Side */}
              <div className="md:w-3/2">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-[#6f232a] leading-tight">
                  Shaping the Future of  Premium Furnishing
                  
           
                </h1>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* Vision Statement */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="bg-[#faf8f6] border border-[#efe7e2] p-8 md:p-14 rounded-sm">
            <p className="text-lg md:text-xl leading-9 text-gray-700 mb-8">
              At <span className="font-semibold text-[#6f232a]">Zynna</span>,
              our vision is to redefine premium furnishing by building a trusted
              ecosystem rooted in craftsmanship, quality, innovation, and
              timeless design.
            </p>

            <p className="text-base md:text-lg leading-8 text-gray-700 mb-8">
              With a legacy that began in{" "}
              <span className="font-semibold">1970</span> through
              <span className="font-semibold"> Deepak Furnishings</span>, we
              aspire to go beyond products and create furnishing solutions that
              enhance lifestyles, support businesses, and strengthen
              partnerships.
            </p>

            <p className="text-base md:text-lg leading-8 text-gray-700">
              Through our five specialised verticals, we aim to deliver
              excellence across homes, hospitality, commercial spaces, and
              industry networks while continuously expanding our reach across
              India and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Five Verticals */}
      <section className="py-10 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-light text-[#6f232a]">
              Our Five Verticals
            </h2>

            <div className="w-20 h-[2px] bg-[#6f232a] mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 md:p-8 text-center hover:shadow-lg transition-all duration-300 bg-white"
              >
                <h3 className="text-lg md:text-xl text-[#6f232a]">
                  {pillar}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-[#faf8f6]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-light text-[#6f232a]">
              What Drives Us
            </h2>

            <div className="w-20 h-[2px] bg-[#6f232a] mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-xl text-[#6f232a] mb-4">Craftsmanship</h3>
              <p className="text-gray-600 leading-7">
                Honouring decades of expertise and attention to detail in every
                solution we create.
              </p>
            </div>

            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-xl text-[#6f232a] mb-4">Quality</h3>
              <p className="text-gray-600 leading-7">
                Delivering premium products and experiences built to exceed
                expectations.
              </p>
            </div>

            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-xl text-[#6f232a] mb-4">Innovation</h3>
              <p className="text-gray-600 leading-7">
                Continuously evolving to meet modern furnishing needs and future
                opportunities.
              </p>
            </div>

            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-xl text-[#6f232a] mb-4">Growth</h3>
              <p className="text-gray-600 leading-7">
                Expanding our presence while building lasting relationships and
                stronger partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-light text-[#6f232a] leading-tight mb-8">
            Building Furnishing
            <br />
            Excellence for Tomorrow
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-8 max-w-3xl mx-auto">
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