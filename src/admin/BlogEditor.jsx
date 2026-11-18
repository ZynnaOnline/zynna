
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, Save, Send } from "lucide-react";
import api from "../lib/api";
import RichTextEditor from "../component/RichTextEditor";

const emptyBlog = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  featuredImage: "",
  category: "General",
  author: "Zynna",
  readTime: 4,
  status: "draft",
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: "",
  },
};

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const BlogEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const imageInput = useRef(null);

  const [form, setForm] = useState(emptyBlog);
  const [loading, setLoading] = useState(Boolean(id));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let active = true;

    api.get("/admin/blogs")
      .then((res) => {
        const blog = (res.data.blogs || []).find((item) => item._id === id);

        if (!blog) {
          throw new Error("Blog not found.");
        }

        if (active) {
          setForm({
            ...emptyBlog,
            ...blog,
            seo: {
              ...emptyBlog.seo,
              ...(blog.seo || {}),
              keywords: Array.isArray(blog.seo?.keywords)
                ? blog.seo.keywords.join(", ")
                : blog.seo?.keywords || "",
            },
          });
          setSlugManuallyEdited(true);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Unable to load blog.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const updateField = (name, value) => {
    setForm((current) => {
      const next = { ...current, [name]: value };

      if (name === "title" && !slugManuallyEdited) {
        next.slug = slugify(value);
      }

      return next;
    });
  };

  const uploadFeaturedImage = async (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be smaller than 10 MB.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const signatureResponse = await api.post("/admin/upload-signature");
      const {
        cloudName,
        apiKey,
        timestamp,
        folder,
        signature,
      } = signatureResponse.data;

      const data = new FormData();
      data.append("file", file);
      data.append("api_key", apiKey);
      data.append("timestamp", timestamp);
      data.append("folder", folder);
      data.append("signature", signature);

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        data
      );

      updateField("featuredImage", response.data.secure_url);
    } catch (err) {
      console.error("Featured image upload error:", err);
      setError(
        err.response?.data?.message || "Featured image upload failed."
      );
    } finally {
      setUploading(false);
      if (imageInput.current) imageInput.current.value = "";
    }
  };

  const saveBlog = async (status) => {
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      status,
      readTime: Number(form.readTime) || 1,
      seo: {
        ...form.seo,
        keywords: String(form.seo.keywords || "")
          .split(",")
          .map((keyword) => keyword.trim())
          .filter(Boolean),
      },
    };

    try {
      if (id) {
        await api.put(`/admin/blogs/${id}`, payload);
      } else {
        await api.post("/admin/blogs", payload);
      }

      navigate("/admin/blogs");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save this blog."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading blog...</p>;
  }

  return (
    <div>
      <Link
        to="/admin/blogs"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-6"
      >
        <ArrowLeft size={16} /> Back to blogs
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[3px] text-gray-400">
            Journal management
          </p>
          <h1 className="font-serif text-4xl text-[#242424] mt-2">
            {id ? "Edit Blog" : "Create Blog"}
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => saveBlog("draft")}
            className="inline-flex items-center gap-2 border border-gray-300 bg-white px-5 py-3 rounded-full text-sm disabled:opacity-50"
          >
            <Save size={16} /> Save Draft
          </button>
          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => saveBlog("published")}
            className="inline-flex items-center gap-2 bg-[#242424] text-white px-5 py-3 rounded-full text-sm disabled:opacity-50"
          >
            <Send size={16} /> {saving ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>

      {error && (
        <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-6">
        <div className="space-y-6 min-w-0">
          <section className="bg-white border border-black/5 rounded-2xl p-5 sm:p-7 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Blog title *
              </label>
              <input
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="Enter your blog title"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#4a3428]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                URL slug *
              </label>
              <div className="flex items-center border border-gray-200 rounded-lg px-4">
                <span className="text-gray-400 text-sm whitespace-nowrap">
                  /blogs/
                </span>
                <input
                  value={form.slug}
                  onChange={(e) => {
                    setSlugManuallyEdited(true);
                    updateField("slug", slugify(e.target.value));
                  }}
                  placeholder="your-blog-url"
                  className="w-full py-3 pl-1 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Short description / excerpt *
              </label>
              <textarea
                rows={3}
                value={form.excerpt}
                onChange={(e) => updateField("excerpt", e.target.value)}
                placeholder="Write a short introduction for the blog..."
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#4a3428]"
              />
            </div>
          </section>

          <section className="bg-white border border-black/5 rounded-2xl p-5 sm:p-7">
            <label className="block text-sm font-medium mb-3">
              Blog content *
            </label>
            <RichTextEditor
              value={form.content}
              onChange={(content) => updateField("content", content)}
            />
          </section>

          <section className="bg-white border border-black/5 rounded-2xl p-5 sm:p-7 space-y-5">
            <h2 className="font-serif text-2xl">SEO Settings</h2>

            <div>
              <label className="block text-sm font-medium mb-2">
                SEO title
              </label>
              <input
                value={form.seo.metaTitle}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    seo: { ...current.seo, metaTitle: e.target.value },
                  }))
                }
                placeholder="Search engine title"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                SEO description
              </label>
              <textarea
                rows={3}
                value={form.seo.metaDescription}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    seo: { ...current.seo, metaDescription: e.target.value },
                  }))
                }
                placeholder="Short search engine description"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                SEO keywords
              </label>
              <input
                value={form.seo.keywords}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    seo: { ...current.seo, keywords: e.target.value },
                  }))
                }
                placeholder="interiors, furnishing, textiles"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none"
              />
              <p className="text-xs text-gray-400 mt-2">
                Separate keywords with commas.
              </p>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="bg-white border border-black/5 rounded-2xl p-5 space-y-4">
            <h2 className="font-serif text-xl">Featured Image</h2>

            {form.featuredImage ? (
              <img
                src={form.featuredImage}
                alt="Blog featured"
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
            ) : (
              <div className="aspect-[4/3] rounded-lg bg-gray-50 border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
                <ImagePlus size={30} />
                <span className="text-xs mt-2">No image selected</span>
              </div>
            )}

            <input
              ref={imageInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => uploadFeaturedImage(e.target.files?.[0])}
            />

            <button
              type="button"
              disabled={uploading}
              onClick={() => imageInput.current?.click()}
              className="w-full border border-gray-300 rounded-full py-3 text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Featured Image"}
            </button>

            <input
              value={form.featuredImage}
              onChange={(e) => updateField("featuredImage", e.target.value)}
              placeholder="Or paste image URL"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs"
            />
          </section>

          <section className="bg-white border border-black/5 rounded-2xl p-5 space-y-4">
            <h2 className="font-serif text-xl">Blog Details</h2>

            <div>
              <label className="block text-sm mb-2">Category</label>
              <input
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                placeholder="e.g. Craft"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Author</label>
              <input
                value={form.author}
                onChange={(e) => updateField("author", e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Read time (minutes)</label>
              <input
                type="number"
                min="1"
                value={form.readTime}
                onChange={(e) => updateField("readTime", e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Status</label>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default BlogEditor;
