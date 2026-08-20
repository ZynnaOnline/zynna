import React from "react";
import { ArrowUpRight, Clock3 } from "lucide-react";

const Blogs = () => {
  const posts = [
    {
      category: "Zynna",
      title: "The Story Behind Zynna",
      description:
        "A luxury furnishing ecosystem shaped by heritage, craft, and scale. Discover the journey and vision behind Zynna.",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
      time: "5 min read",
    },
    {
      category: "Vision",
      title: "Building a New Era of Furnishing",
      description:
        "Zynna brings together experience, craftsmanship, design and scale to create a connected furnishing ecosystem.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      time: "4 min read",
    },
    {
      category: "Craft",
      title: "Where Craft Meets Contemporary Living",
      description:
        "Thoughtful design begins with understanding materials, textures and the details that make a space feel truly considered.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      time: "4 min read",
    },
    {
      category: "Textiles",
      title: "The Details That Transform a Space",
      description:
        "From texture and colour to movement and finish, textiles play an important role in defining the character of an interior.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85",
      time: "3 min read",
    },
    {
      category: "Projects",
      title: "From Vision to Real Spaces",
      description:
        "Exploring how thoughtful planning, design and execution come together to create distinctive spaces and experiences.",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
      time: "5 min read",
    },
    {
      category: "Homes",
      title: "Designing Spaces That Feel Like Home",
      description:
        "Creating meaningful spaces is about more than aesthetics. It is about comfort, character, functionality and the experience of living.",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
      time: "4 min read",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-[#f8f8f6]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[60vh] sm:min-h-[65vh] flex items-center justify-center px-6 lg:px-20 overflow-hidden bg-[#202020]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2200&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

        <div className="relative z-10 max-w-[900px] mx-auto text-center text-white">

          <p className="uppercase tracking-[4px] text-[10px] sm:text-xs text-white/60">
            The Zynna Journal
          </p>

          <h1 className="font-serif font-normal text-[46px] sm:text-[62px] lg:text-[78px] leading-[1.02] mt-5">
            Stories That Shape
            <br />
            <span className="italic">Beautiful Spaces</span>
          </h1>

          <p className="max-w-[650px] mx-auto mt-7 text-white/70 text-[14px] sm:text-[16px] leading-7">
            Discover stories, ideas and perspectives from the world of
            furnishing, design, craftsmanship and the evolving Zynna
            ecosystem.
          </p>

          <div className="mt-9">

            <a
              href="#stories"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-[#222] text-sm font-medium hover:bg-gray-100 transition"
            >
              Explore Stories
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>
      </section>


   
      {/* =========================================================
          FEATURED STORY
      ========================================================= */}
      <section
        id="stories"
        className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f8f6]"
      >

        <div className="max-w-[1180px] mx-auto">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">

            <div>

              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Featured
              </p>

              <h2 className="font-serif text-[38px] sm:text-[48px] text-[#242424] mt-3">
                The Zynna Story
              </h2>

            </div>

            <p className="text-xs uppercase tracking-[2px] text-gray-400">
              Featured Journal
            </p>

          </div>


          <article className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[20px] overflow-hidden border border-black/[0.05]">

            {/* Image */}

            <div className="h-[320px] sm:h-[430px] lg:h-[560px] overflow-hidden">

              <img
                src={posts[0].image}
                alt={posts[0].title}
                className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
              />

            </div>


            {/* Content */}

            <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center">

              <p className="uppercase tracking-[2px] text-[10px] text-gray-400">
                {posts[0].category}
              </p>

              <h3 className="font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#242424] mt-4">
                {posts[0].title}
              </h3>

              <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                {posts[0].description}
              </p>

              <div className="flex items-center gap-2 mt-7 text-xs text-gray-400">

                <Clock3 size={14} strokeWidth={1.5} />

                <span>{posts[0].time}</span>

              </div>

              <button
                type="button"
                className="mt-8 w-fit inline-flex items-center gap-3 bg-[#222] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-black transition group"
              >
                Read Story

                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />

              </button>

            </div>

          </article>

        </div>
      </section>


      {/* =========================================================
          LATEST STORIES
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-white">

        <div className="max-w-[1180px] mx-auto">

          <div className="max-w-[700px] mb-14">

            <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
              Discover
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] text-[#242424] mt-3">
              Latest Stories
            </h2>

            <p className="mt-5 text-gray-600 text-[14px] sm:text-[15px] leading-7">
              Explore perspectives from across the Zynna ecosystem —
              from craftsmanship and textiles to projects, homes and
              contemporary design.
            </p>

          </div>


          {/* Cards */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">

            {posts.slice(1).map((post, index) => (

              <article
                key={index}
                className="group"
              >

                {/* Image */}

                <div className="relative h-[260px] sm:h-[290px] overflow-hidden rounded-[18px] bg-[#eee]">

                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                  />

                  <div className="absolute top-4 left-4">

                    <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[9px] uppercase tracking-[1.5px] text-gray-600">
                      {post.category}
                    </span>

                  </div>

                </div>


                {/* Content */}

                <div className="pt-6">

                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[1.5px] text-gray-400">

                    <Clock3 size={13} strokeWidth={1.5} />

                    <span>{post.time}</span>

                  </div>

                  <h3 className="font-serif text-[27px] sm:text-[29px] leading-[1.15] text-[#252525] mt-3 group-hover:text-gray-600 transition">

                    {post.title}

                  </h3>

                  <p className="mt-3 text-gray-500 text-[13px] sm:text-[14px] leading-6">

                    {post.description}

                  </p>

                  <button
                    type="button"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#292929]"
                  >
                    Read More

                    <ArrowUpRight
                      size={15}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />

                  </button>

                </div>

              </article>

            ))}

          </div>

        </div>
      </section>


 

    </main>
  );
};

export default Blogs;

