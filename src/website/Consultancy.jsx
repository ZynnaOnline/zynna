import React from "react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Target,
  TrendingUp,
  Layers3,
  Award,
  Users,
  Building2,
} from "lucide-react";

import Form from "../component/Form";

const Consultancy = () => {
  const programs = [
    {
      number: "01",
      title: "30 Min. Brand Blueprint Discovery Call",
      description:
        "A personalised 1:1 session to assess your business, identify what is holding you back, clarify your direction, and uncover the next steps for building a stronger premium brand.",
      icon: Compass,
    },
    {
      number: "02",
      title: "Legacy Brand Mentorship",
      description:
        "An exclusive 1:1 mentorship experience designed for founders who want practical guidance, stronger positioning, better systems, and support in turning their business into a recognised premium brand.",
      icon: Target,
    },
    {
      number: "03",
      title: "Legacy Brand Setup Suite",
      description:
        "A high-touch transformation program focused on setting up, refining, and strengthening your brand so it is positioned for long-term growth, premium clients, and sustainable success.",
      icon: Layers3,
    },
  ];

  const outcomes = [
    "Clarify your premium brand position and offers",
    "Attract and convert higher-value clients consistently",
    "Scale without sacrificing margins or quality",
  ];

  const approach = [
    {
      number: "01",
      title: "Clarity",
      text:
        "Understand where your business stands, what is working, and which areas are preventing you from reaching the next level.",
    },
    {
      number: "02",
      title: "Positioning",
      text:
        "Define a clear premium position, strengthen your offer, and communicate the value that makes your business different.",
    },
    {
      number: "03",
      title: "Execution",
      text:
        "Turn strategy into practical actions, systems, and processes that can actually be implemented inside your business.",
    },
    {
      number: "04",
      title: "Growth",
      text:
        "Build repeatable and profitable growth while protecting quality, margins, reputation, and control.",
    },
  ];

  return (
    <>
      <main className="w-full overflow-hidden bg-[#f8f8f6]">

        {/* =========================================================
            HERO
        ========================================================= */}
        <section className="relative min-h-[68vh] sm:min-h-[72vh] flex items-center justify-center px-6 lg:px-20 overflow-hidden bg-[#f8f5ef]">

          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://res.cloudinary.com/pvxnpawn/image/upload/v1787639993/1.jpg')",
            }}
          />

          <div className="absolute inset-0 bg-black/15" />

          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70" />

          <div className="relative z-10 max-w-[950px] mx-auto text-center text-white">

            <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/55">
              Consultancy by Reteish Sharma
            </p>

            <h1 className="font-serif font-normal text-[46px] sm:text-[62px] lg:text-[82px] leading-[1.02] mt-5">
              Build a Brand
              <br />
              <span className="italic">
                That Becomes a Legacy.
              </span>
            </h1>

            <p className="max-w-[690px] mx-auto mt-7 text-white/70 text-[14px] sm:text-[16px] leading-7">
              Practical, experience-led consultancy for interior,
              construction, design and architecture entrepreneurs who
              want to build premium brands and scale with clarity.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 mt-9">

              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-3 bg-white text-[#222] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition"
              >
                Explore Programs
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#book"
                className="inline-flex items-center justify-center border border-white/25 text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-white hover:text-[#222] transition"
              >
                Book a Session
              </a>

            </div>
          </div>
        </section>

        {/* =========================================================
            INTRODUCTION
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

          <div className="max-w-[900px] mx-auto text-center">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              The Legacy Brand Blueprint
            </p>

            <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.08] text-[#242424] mt-4">
              Stop building projects.
              <br />
              Start building a brand.
            </h2>

            <p className="mt-7 text-gray-600 text-[14px] sm:text-[16px] leading-8">
              Great projects can build a reputation. A great brand
              builds a legacy.
            </p>

            <p className="mt-4 text-gray-600 text-[14px] sm:text-[16px] leading-8">
              This consultancy is designed for entrepreneurs and
              business owners in the interior and construction space
              who want stronger positioning, premium clients,
              better systems, and sustainable growth.
            </p>

          </div>
        </section>

          {/* =========================================================
            ABOUT RETEISH
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

          <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

            {/* IMAGE */}
            <div className="relative h-[440px] sm:h-[540px] lg:h-[650px] rounded-[22px] overflow-hidden">

              <img
                src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787641017/New_Zynna_Brochure_2_page-0004_wzagvk.jpg"
                alt="Reteish Sharma"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-5 left-5 right-5">

                <div className="bg-[#f8f5ef] backdrop-blur-md rounded-xl p-5">

                  <p className="uppercase tracking-[2px] text-[9px] text-gray-400">
                    Reteish Sharma
                  </p>

                  <p className="font-serif text-xl mt-2">
                    Entrepreneur & Private Business Coach
                  </p>

                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div>

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                About Reteish Sharma
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
                Experience
                <br />
                turned into
                <br />
                a blueprint.
              </h2>

              <p className="mt-7 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Reteish Sharma is an entrepreneur and private business
                coach who works with founders that want to scale with
                clarity and control.
              </p>

              <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                He is the founder of Zynna, Wedcovers, Drapeskart and
                Decor Guild — leading brands in home furnishings,
                hotel FF&E and custom window dressings with a strong
                global presence.
              </p>

              <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Through Zynna, he has partnered with leading hotel
                chains, delivering value-engineered bespoke window
                solutions across India and international markets.
              </p>

              <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Today, Reteish provides practical, experience-led
                mentorship focused on execution, systems and
                sustainable growth.
              </p>

              <div className="mt-7 pt-6 border-t border-black/[0.08]">

                <p className="text-xs text-gray-400 leading-6">
                  Born and raised in Delhi · Springdales School ·
                  Hansraj College · Design foundation from NID Ahmedabad
                </p>

              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            WHAT YOU GET
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-white">

          <div className="max-w-[1100px] mx-auto">

            <div className="text-center max-w-[700px] mx-auto mb-14">

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                What You'll Get
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
                Clarity. Positioning. Growth.
              </h2>

              <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Build a business that is not only known for the work
                it delivers, but remembered for the brand it creates.
              </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {outcomes.map((item, index) => (
                <div
                  key={item}
                  className="bg-[#f8f5ef] border border-black/[0.06] rounded-[18px] p-7 sm:p-9 min-h-[230px]"
                >

                  <span className="font-serif text-[30px] text-gray-300">
                    0{index + 1}
                  </span>

                  <div className="mt-8 flex gap-3">

                    <Check
                      size={18}
                      strokeWidth={1.5}
                      className="mt-1 shrink-0"
                    />

                    <h3 className="font-serif text-[25px] leading-[1.2] text-[#292929]">
                      {item}
                    </h3>

                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>
                {/* =========================================================
            PROGRAMS
        ========================================================= */}
        <section
          id="programs"
          className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-[#f8f5ef]"
        >

          <div className="max-w-[1180px] mx-auto">

            <div className="max-w-[760px] mb-14">

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Choose Your Legacy Path
              </p>

              <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.08] text-[#242424] mt-3">
                Select the program
                <br />
                that matches your vision.
              </h2>

              <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7 max-w-[650px]">
                Whether you need clarity, strategic mentorship or
                complete brand support, choose the path that fits
                where you are today and where you want to go next.
              </p>

            </div>

            <div className="space-y-4">

              {programs.map((program) => {

                const Icon = program.icon;

                return (
                  <article
                    key={program.number}
                    className="bg-white rounded-[20px] border border-black/[0.06] p-7 sm:p-9 lg:p-11"
                  >

                    <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr_auto] gap-6 lg:gap-10 items-start">

                      {/* NUMBER */}
                      <div>
                        <span className="font-serif text-[30px] text-gray-300">
                          {program.number}
                        </span>
                      </div>

                      {/* CONTENT */}
                      <div>

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center">

                            <Icon
                              size={17}
                              strokeWidth={1.4}
                            />

                          </div>

                          <p className="uppercase tracking-[2px] text-[9px] text-gray-400">
                            Legacy Brand Blueprint
                          </p>

                        </div>

                        <h3 className="font-serif text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.1] text-[#252525] mt-5">
                          {program.title}
                        </h3>

                        <p className="max-w-[720px] mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                          {program.description}
                        </p>

                      </div>

                      {/* BUTTON */}
                      <div className="lg:pt-2">

                        <a
                          href="#book"
                          className="inline-flex items-center justify-center gap-2 bg-[#222] text-white px-6 py-3 rounded-full text-sm hover:bg-black transition whitespace-nowrap"
                        >
                          Explore
                          <ArrowUpRight size={15} />
                        </a>

                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          </div>
        </section>

        {/* =========================================================
            MASTERCLASS
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

          <div className="max-w-[1180px] mx-auto  gap-10 lg:gap-20 items-center">

            <div className="relative h-[400px] sm:h-[500px] rounded-[22px] overflow-hidden">

              <img
                src="https://res.cloudinary.com/pvxnpawn/image/upload/v1787640262/Masterclass.png"
                alt="Reteish Sharma Masterclass"
                className="w-full h-full object-cover"
              />

            </div>

            <div>

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Recorded Session
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
                Reteish Sharma
                <br />
                Masterclass.
              </h2>

              <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Access the complete recorded masterclass featuring
                Reteish Sharma's proven Legacy Brand Blueprint
                methodology.
              </p>

              <p className="mt-4 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                Learn premium positioning strategies, client
                acquisition tactics and practical frameworks for
                building and scaling an interior or construction
                business.
              </p>

              <a
                href="#book"
                className="mt-8 inline-flex items-center gap-3 bg-[#222] text-white px-7 py-3.5 rounded-full text-sm hover:bg-black transition"
              >
                Access Masterclass
                <ArrowUpRight size={16} />
              </a>

            </div>
          </div>
        </section>

        {/* =========================================================
            FREE BOOKS
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-[#f8f5ef]">

          <div className="max-w-[1180px] mx-auto">

            <div className="max-w-[720px] mb-14">

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Free Books With Recorded Lectures
              </p>

              <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.08] text-[#242424] mt-3">
                Build the knowledge
                <br />
                behind the brand.
              </h2>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

              {[
                {
                  image: "Book1.jpg",
                  title: "Legacy Brand Foundations",
                  text:
                    "The essential guide to building premium brands in interior and construction.",
                },
                {
                  image: "Book2.jpg",
                  title: "Pricing for Premium Brands",
                  text:
                    "Strategies for commanding higher prices while maintaining premium positioning.",
                },
                {
                  image: "Book3.jpg",
                  title: "Client Acquisition Mastery",
                  text:
                    "Proven methods for attracting and converting high-value clients.",
                },
                {
                  image: "Book4.jpg",
                  title: "Scaling Without Sacrifice",
                  text:
                    "Grow while maintaining quality, premium margins and control.",
                },
              ].map((book) => (

                <article
                  key={book.title}
                  className="bg-white rounded-[18px] overflow-hidden border border-black/[0.06]"
                >

                  <div className="h-[240px] sm:h-[320px]">

                    <img
                      src={`https://www.reteishsharma.com/${book.image}`}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />

                  </div>

                  <div className="p-5 sm:p-7">

                    <h3 className="font-serif text-[22px] sm:text-[27px] leading-[1.15] text-[#292929]">
                      {book.title}
                    </h3>

                    <p className="mt-3 text-gray-500 text-[12px] sm:text-[14px] leading-6">
                      {book.text}
                    </p>

                    <p className="mt-4 text-[10px] uppercase tracking-[2px] text-gray-400">
                      Free with Masterclass
                    </p>

                  </div>
                </article>

              ))}

            </div>
          </div>
        </section>

        {/* =========================================================
            APPROACH
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white">

          <div className="max-w-[1100px] mx-auto">

            <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-20">

              <div>

                <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                  The Approach
                </p>

                <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.08] text-[#242424] mt-4">
                  Practical
                  <br />
                  mentorship.
                  <br />
                  Real execution.
                </h2>

                <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                  No complicated theory. The methodology is built
                  around practical experience, systems and actions
                  that help entrepreneurs create sustainable growth.
                </p>

              </div>

              <div>

                {approach.map((item) => (

                  <div
                    key={item.number}
                    className="flex gap-5 sm:gap-7 py-7 border-b border-black/[0.08]"
                  >

                    <span className="font-serif text-xl text-gray-300">
                      {item.number}
                    </span>

                    <div>

                      <h3 className="font-serif text-[27px] text-[#292929]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-gray-500 text-[13px] sm:text-[14px] leading-6 max-w-[550px]">
                        {item.text}
                      </p>

                    </div>
                  </div>

                ))}

              </div>
            </div>
          </div>
        </section>
        {/* =========================================================
            WHO IT IS FOR
        ========================================================= */}
        <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f5ef]">

          <div className="max-w-[1100px] mx-auto text-center">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Built For Founders
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[55px] text-[#242424] mt-3">
              For entrepreneurs ready
              <br />
              to build something lasting.
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-12">

              {[
                "Interior Entrepreneurs",
                "Construction Businesses",
                "Design Studios",
                "Contractors",
                "Architecture Firms",
                "Growing Founders",
              ].map((item) => (

                <div
                  key={item}
                  className="bg-white border border-black/[0.06] rounded-xl px-4 py-5 sm:py-6 text-[11px] sm:text-sm text-[#3c3c3c]"
                >
                  {item}
                </div>

              ))}

            </div>
          </div>
        </section>

        {/* =========================================================
            TESTIMONIALS
        ========================================================= */}
        <section
          id="testimonials"
          className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-white"
        >

          <div className="max-w-[1180px] mx-auto">

            <div className="max-w-[700px] mb-14">

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                What Our Mentees Say
              </p>

              <h2 className="font-serif text-[38px] sm:text-[50px] lg:text-[58px] text-[#242424] mt-3">
                Businesses transformed
                <br />
                through the blueprint.
              </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

              {[
                {
                  name: "Arvind Bhanu",
                  role: "Builder",
                  text:
                    "Reteish's masterclass completely changed how I position my construction brand. We went from local to premium in 6 months.",
                },
                {
                  name: "Neetanjali",
                  role: "Interior Designer",
                  text:
                    "The blueprint showed me how to build a legacy brand in interior design. My leads have tripled and inquiries are now premium clients.",
                },
                {
                  name: "Raghu Das",
                  role: "Contractor",
                  text:
                    "Never thought our construction company could become a household name. Reteish's methodology made it possible.",
                },
                {
                  name: "Parchi Desai",
                  role: "Design Studio",
                  text:
                    "The masterclass taught me that building a brand is more important than just doing projects. Now we're recognized as the premium choice.",
                },
                {
                  name: "Raj Vir Singh",
                  role: "Real Estate Developer",
                  text:
                    "Reteish's insights on positioning helped us command 40% higher prices. Best investment in our business growth.",
                },
                {
                  name: "Arjun Maheswari",
                  role: "Architecture Firm",
                  text:
                    "The Legacy Brand Blueprint transformed how I communicate my value. Now clients come to me, not the other way around.",
                },
                {
                  name: "Manish K Gupta",
                  role: "Design Consultancy",
                  text:
                    "Reteish showed us how to turn our construction work into a premium brand story. Our projects now sell themselves.",
                },
                {
                  name: "Karan Jaju",
                  role: "Construction Company",
                  text:
                    "The masterclass gave me a clear roadmap to build a legacy. We're now the go-to name in premium construction in our city.",
                },
                {
                  name: "Arman Ali",
                  role: "Interior Designer",
                  text:
                    "Reteish's framework helped me differentiate my interior business from competitors. Now I'm the premium choice.",
                },
              ].map((item) => (

                <article
                  key={item.name}
                  className="bg-[#f8f5ef] border border-black/[0.06] rounded-[18px] p-7 sm:p-8"
                >

                  <div className="flex gap-2 mb-5">

                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className="text-[13px] text-[#292929]"
                      >
                        ★
                      </span>
                    ))}

                  </div>

                  <p className="text-gray-600 text-[13px] sm:text-[14px] leading-7">
                    "{item.text}"
                  </p>

                  <div className="mt-6 pt-5 border-t border-black/[0.08]">

                    <h3 className="font-serif text-[20px] text-[#292929]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-[10px] uppercase tracking-[1.5px] text-gray-400">
                      {item.role}
                    </p>

                  </div>
                </article>

              ))}

            </div>
          </div>
        </section>

        {/* =========================================================
            BOOK A SESSION
        ========================================================= */}
        <section
          id="book"
          className="py-20 sm:py-24 lg:py-32 px-6 lg:px-20 bg-[#242424]"
        >

          <div className="max-w-[900px] mx-auto text-center text-white">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-white/40">
              Start Your Legacy
            </p>

            <h2 className="font-serif text-[40px] sm:text-[52px] lg:text-[65px] leading-[1.08] mt-4">
              Your next chapter
              <br />
              starts with clarity.
            </h2>

            <p className="max-w-[650px] mx-auto mt-6 text-white/60 text-[14px] sm:text-[15px] leading-7">
              Book a session with Reteish Sharma and take the first
              step toward stronger positioning, premium clients and
              sustainable growth.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center justify-center gap-3 bg-white text-[#222] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition"
            >
              Book a Session
              <ArrowUpRight size={16} />
            </a>

          </div>
        </section>

        {/* =========================================================
            CONTACT FORM
        ========================================================= */}
        <section
          id="contact"
          className="bg-[#f8f5ef] py-20 sm:py-24"
        >
          <Form />
        </section>

      </main>
    </>
  );
};

export default Consultancy;