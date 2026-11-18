
import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Newspaper,
  Plus,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import api from "../lib/api";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;

    api.get("/admin/me")
      .then((response) => {
        if (active) setAdmin(response.data.admin);
      })
      .catch(() => {
        if (active) navigate("/admin/login", { replace: true });
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.post("/admin/logout");
    } finally {
      navigate("/admin/login", { replace: true });
    }
  };

  const links = [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/admin/blogs", label: "All Blogs", icon: Newspaper },
    { to: "/admin/blogs/new", label: "Create Blog", icon: Plus },
  ];

  if (checking) {
    return (
      <div className="min-h-screen bg-[#f8f5ef] flex items-center justify-center text-gray-500">
        Checking admin session...
      </div>
    );
  }

  if (!admin) return null;

  return (
    <div className="min-h-screen bg-[#f8f5ef] md:flex">
      <aside className="hidden md:flex w-64 bg-[#242424] text-white flex-col min-h-screen p-6">
        <div className="mb-12">
          <p className="font-serif text-3xl">Zynna</p>
          <p className="text-[10px] uppercase tracking-[3px] text-white/50 mt-2">
            Journal Admin
          </p>
        </div>

        <nav className="space-y-2 flex-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-white text-[#242424]"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/15 pt-5">
          <p className="text-sm text-white">{admin.name}</p>
          <p className="text-xs text-white/50 mt-1 break-all">{admin.email}</p>
          <button
            onClick={handleLogout}
            className="mt-5 flex items-center gap-2 text-sm text-white/70 hover:text-white"
          >
            <LogOut size={17} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="md:hidden bg-[#242424] text-white p-4 flex items-center justify-between">
          <span className="font-serif text-2xl">Zynna Admin</span>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {menuOpen && (
          <nav className="md:hidden bg-[#242424] text-white px-4 pb-4 space-y-2">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10"
              >
                <Icon size={18} /> {label}
              </NavLink>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 p-3"
            >
              <LogOut size={18} /> Logout
            </button>
          </nav>
        )}

        <main className="p-5 sm:p-8 lg:p-10 max-w-[1500px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
