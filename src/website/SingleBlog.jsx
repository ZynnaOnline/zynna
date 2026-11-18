
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock3 } from "lucide-react";
import api from "../lib/api";

const SingleBlog = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setLoading(true);
    setBlog(null);
    setError("");

    api.get(`/blogs/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (active) setBlog(res.data.blog);
      })
      .catch((err) => {
        if (active) {
          setError(
            err.response?.status === 404
              ? "This story could not be found."
              : "Unable to load this story. Please try again."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (blog) {
      document.title = blog.seo?.metaTitle || blog.title;

      const description =
        blog.seo?.metaDescription || blog.excerpt || "";

      let meta = document.querySelector('meta[name="description"]');

      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }

      meta.content = description;
    }

    return () => {
      document.title = "Zynna";
    };
  }, [blog]);

  if (loading) {
    return (
      <main className="min-h-[60vh] bg-[#f8f5ef] flex items-center justify-center text-gray-500">
        Loading story...
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="min-h-[60vh] bg-[#f8f5ef] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-3xl text-[#242424]">
          Story unavailable
        </h1>
        <p className="text-gray-500 mt-3">
          {error || "This story could not be found."}
        </p>
        <Link
          to="/blogs"
          className="mt-7 bg-[#242424] text-white rounded-full px-6 py-3 text-sm"
        >
          Back to Journal
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#f8f5ef] min-h-screen">
      <article className="max-w-[1050px] mx-auto px-6 py-14 sm:py-20">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
        >
          <ArrowLeft size={16} /> Back to Journal
        </Link>

        <header className="max-w-[850px] mx-auto text-center py-12 sm:py-16">
          <p className="text-xs uppercase tracking-[3px] text-gray-400">
            {blog.category}
          </p>

          <h1 className="font-serif text-[38px] sm:text-[54px] leading-tight text-[#242424] mt-5">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="text-gray-600 text-base sm:text-lg leading-8 mt-6">
              {blog.excerpt}
            </p>
          )}

          <div className="flex items-center justify-center gap-4 text-xs text-gray-400 mt-7">
            <span>{blog.author}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={13} /> {blog.readTime || 1} min read
            </span>
          </div>
        </header>

        {blog.featuredImage && (
          <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-gray-200 mb-12">
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div
          className="blog-article-content max-w-[780px] mx-auto bg-white rounded-2xl p-6 sm:p-12 text-[#38332f]"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </article>

      <style>{`
        .blog-article-content {
          overflow-wrap: anywhere;
          font-size: 16px;
          line-height: 1.9;
        }
        .blog-article-content h1,
        .blog-article-content h2,
        .blog-article-content h3 {
          font-family: Georgia, serif;
          color: #242424;
          line-height: 1.25;
          margin: 2rem 0 1rem;
        }
        .blog-article-content h1 { font-size: 2rem; }
        .blog-article-content h2 { font-size: 1.7rem; }
        .blog-article-content h3 { font-size: 1.35rem; }
        .blog-article-content p { margin: 1rem 0; }
        .blog-article-content img {
          max-width: 100%;
          height: auto;
          border-radius: 12px;
          margin: 1.5rem auto;
        }
        .blog-article-content ul,
        .blog-article-content ol {
          padding-left: 1.5rem;
          margin: 1rem 0;
        }
        .blog-article-content ul { list-style: disc; }
        .blog-article-content ol { list-style: decimal; }
        .blog-article-content blockquote {
          border-left: 3px solid #4a3428;
          padding-left: 1rem;
          color: #71665f;
          margin: 1.5rem 0;
        }
        .blog-article-content a {
          text-decoration: underline;
          color: #4a3428;
        }
      `}</style>
    </main>
  );
};

export default SingleBlog;
