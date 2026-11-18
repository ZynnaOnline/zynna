
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import api from "../lib/api";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadBlogs = async () => {
    try {
      const res = await api.get("/admin/blogs");
      setBlogs(res.data.blogs || []);
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to load blogs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const deleteBlog = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this blog?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/blogs/${id}`);
      setBlogs((current) => current.filter((blog) => blog._id !== id));
      setMessage("Blog deleted successfully.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to delete blog.");
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[3px] text-gray-400">
            Content
          </p>
          <h1 className="font-serif text-4xl text-[#242424] mt-2">
            All Blogs
          </h1>
        </div>

        <Link
          to="/admin/blogs/new"
          className="inline-flex items-center justify-center gap-2 bg-[#242424] text-white px-5 py-3 rounded-full text-sm"
        >
          <Plus size={17} /> Create Blog
        </Link>
      </div>

      {message && (
        <p className="text-sm text-gray-600 bg-white border rounded-lg p-3 mb-5">
          {message}
        </p>
      )}

      <div className="bg-white border border-black/5 rounded-2xl overflow-hidden">
        {loading ? (
          <p className="p-8 text-gray-500">Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-serif text-2xl">No blogs yet</p>
            <p className="text-sm text-gray-500 mt-2">
              Create your first journal story.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="p-4">Blog</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((blog) => (
                  <tr key={blog._id} className="border-t border-gray-100">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {blog.featuredImage && (
                          <img
                            src={blog.featuredImage}
                            alt=""
                            className="w-14 h-14 rounded-lg object-cover"
                          />
                        )}
                        <div>
                          <p className="font-medium text-[#242424]">
                            {blog.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            /blogs/{blog.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {blog.category}
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          blog.status === "published"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {blog.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/admin/blogs/edit/${blog._id}`}
                          title="Edit blog"
                          className="text-gray-600 hover:text-black"
                        >
                          <Pencil size={17} />
                        </Link>
                        {blog.status === "published" && (
                          <a
                            href={`/blogs/${blog.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            title="View blog"
                            className="text-gray-600 hover:text-black"
                          >
                            <ExternalLink size={17} />
                          </a>
                        )}
                        <button
                          onClick={() => deleteBlog(blog._id)}
                          title="Delete blog"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogList;
