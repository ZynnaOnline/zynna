
import React, { useEffect, useState } from "react";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../lib/api";

const Blogs = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.get("/blogs")
      .then((res) => {
        if (active) setPosts(res.data.blogs || []);
      })
      .catch((err) => {
        console.error("Public blogs error:", err);
        if (active) setError("Unable to load stories right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const featured = posts[0];
  const latestPosts = posts.slice(1);

  const readTime = (post) => `${post.readTime || 1} min read`;

  return (
    <main className="w-full overflow-hidden bg-[#f8f5ef]">
      {/* FEATURED STORY */}
      <section
        id="stories"
        className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20"
      >
        <div className="w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-400">
                Featured
              </p>

              <h1 className="font-serif text-[38px] sm:text-[48px] text-[#242424] mt-3">
                The Zynna Story
              </h1>
            </div>

            <p className="text-xs uppercase tracking-[2px] text-gray-400">
              Featured Journal
            </p>
          </div>

          {loading ? (
            <div className="bg-white rounded-[20px] p-10 text-gray-400">
              Loading featured story...
            </div>
          ) : error ? (
            <div className="bg-white rounded-[20px] p-10 text-red-500">
              {error}
            </div>
          ) : featured ? (
            <article className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[20px] overflow-hidden border border-black/[0.05]">
              <div className="h-[320px] sm:h-[430px] lg:h-[560px] overflow-hidden bg-[#eee]">
                {featured.featuredImage && (
                  <img
                    src={featured.featuredImage}
                    alt={featured.title}
                    className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                  />
                )}
              </div>

              <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
                <p className="uppercase tracking-[2px] text-[10px] text-gray-400">
                  {featured.category}
                </p>

                <h3 className="font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#242424] mt-4">
                  {featured.title}
                </h3>

                <p className="mt-6 text-gray-600 text-[14px] sm:text-[15px] leading-7">
                  {featured.excerpt}
                </p>

                <div className="flex items-center gap-2 mt-7 text-xs text-gray-400">
                  <Clock3 size={14} strokeWidth={1.5} />
                  <span>{readTime(featured)}</span>
                </div>

                <Link
                  to={`/blogs/${featured.slug}`}
                  className="mt-8 w-fit inline-flex items-center gap-3 bg-[#222] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-black transition group"
                >
                  Read Story
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </Link>
              </div>
            </article>
          ) : (
            <div className="bg-white rounded-[20px] p-10 text-center">
              <h3 className="font-serif text-2xl text-[#242424]">
                Stories coming soon
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Our journal is being updated. Please visit again soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* LATEST STORIES */}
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
              Explore perspectives from across the Zynna ecosystem — from
              craftsmanship and textiles to projects, homes and contemporary
              design.
            </p>
          </div>

          {loading ? (
            <p className="text-gray-400">Loading latest stories...</p>
          ) : latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {latestPosts.map((post) => (
                <article key={post._id} className="group">
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="block relative h-[260px] sm:h-[290px] overflow-hidden rounded-[18px] bg-[#eee]"
                  >
                    {post.featuredImage && (
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                      />
                    )}

                    <div className="absolute top-4 left-4">
                      <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[9px] uppercase tracking-[1.5px] text-gray-600">
                        {post.category}
                      </span>
                    </div>
                  </Link>

                  <div className="pt-6">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[1.5px] text-gray-400">
                      <Clock3 size={13} strokeWidth={1.5} />
                      <span>{readTime(post)}</span>
                    </div>

                    <Link to={`/blogs/${post.slug}`}>
                      <h3 className="font-serif text-[27px] sm:text-[29px] leading-[1.15] text-[#252525] mt-3 group-hover:text-gray-600 transition">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-3 text-gray-500 text-[13px] sm:text-[14px] leading-6">
                      {post.excerpt}
                    </p>

                    <Link
                      to={`/blogs/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#292929]"
                    >
                      Read More
                      <ArrowUpRight
                        size={15}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : !loading && posts.length === 1 ? (
            <p className="text-sm text-gray-400">
              More stories will be available soon.
            </p>
          ) : null}
        </div>
      </section>
    </main>
  );
};

export default Blogs;
