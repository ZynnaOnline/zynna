
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Globe, FileEdit, Plus, ArrowRight } from "lucide-react";
import api from "../lib/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/dashboard")
      .then((res) => setStats(res.data.stats))
      .catch((err) => console.error("Dashboard error:", err))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Total Blogs", value: stats.total, icon: FileText },
    { label: "Published", value: stats.published, icon: Globe },
    { label: "Drafts", value: stats.drafts, icon: FileEdit },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-9">
        <div>
          <p className="text-xs uppercase tracking-[3px] text-gray-400">
            Overview
          </p>
          <h1 className="font-serif text-4xl text-[#242424] mt-2">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Manage your Zynna journal content.
          </p>
        </div>

        <Link
          to="/admin/blogs/new"
          className="inline-flex items-center justify-center gap-2 bg-[#242424] text-white px-6 py-3 rounded-full text-sm"
        >
          <Plus size={17} /> Create New Blog
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {cards.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="bg-white border border-black/5 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{label}</span>
              <Icon className="text-gray-400" size={21} />
            </div>
            <p className="text-4xl font-serif text-[#242424] mt-5">
              {loading ? "—" : value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-black/5 rounded-2xl p-6 sm:p-8 mt-7">
        <h2 className="font-serif text-2xl text-[#242424]">
          Manage your journal
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Create new stories, update existing posts, save drafts or publish
          directly to your website.
        </p>
        <Link
          to="/admin/blogs"
          className="inline-flex items-center gap-2 text-sm mt-6 font-medium"
        >
          View all blogs <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
