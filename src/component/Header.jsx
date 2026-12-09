import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import EnquiryModal from "./EnquiryModal";

const LOGO = "/images/zynna_think_curtains-_think_zynna_hyahqi.webp";

const NAV = [
  { name: "Why Zynna", path: "/vision" },
  { name: "Curtains", path: "/curtains" },
  { name: "Textiles", path: "/textiles" },
  { name: "Homes", path: "/home" },
  { name: "Bespoke", path: "/bespokes" },
  { name: "Commercial", path: "/commercial" },
  { name: "Portfolio", path: "/portfolio" },
  {
    name: "Consultancy",
    children: [
      { name: "RSM", note: "Masterclass for retailers", path: "/consultancy/rsm" },
      { name: "RSD", note: "Design and detailing studio", path: "/consultancy/rsd" },
    ],
  },
  { name: "Journal", path: "/blogs" },
  { name: "Contact", path: "/contact" },
];

const Ext = () => (
  <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1h6v6M9 1 1 9" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [ask, setAsk] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu]);

  // any link or button elsewhere on the site can open the enquiry form with data-enquire
  useEffect(() => {
    const open = (e) => {
      const t = e.target.closest?.("[data-enquire]");
      if (t) { e.preventDefault(); setAsk(true); }
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  const flat = NAV.flatMap((n) => n.children || [n]);

  return (
    <>
      <header className={`z-head${scrolled ? " is-scrolled" : ""}`}>
        <div className="z-strip">
          <div className="z-strip__in">
            <span>
              Think Curtains. Think Zynna. &nbsp;·&nbsp; Studio in DLF Phase III, Gurgaon &nbsp;·&nbsp;{" "}
              <a href="tel:+918800361361">+91 88003 61361</a>
            </span>
            <span className="z-strip__brands">
              <a href="https://zynnaonline.in/" target="_blank" rel="noopener noreferrer">Zynna Online <Ext /></a>
              <a href="https://decorguildd.com/" target="_blank" rel="noopener noreferrer">Decor Guildd <Ext /></a>
            </span>
          </div>
        </div>

        <div className="z-bar">
          <div className="z-bar__in">
            <Link to="/" className="z-logo" aria-label="Zynna home">
              <img src={LOGO} alt="Zynna — Think Curtains. Think Zynna." />
            </Link>

            <nav className="z-nav" aria-label="Main">
              {NAV.map((item) =>
                item.children ? (
                  <div className="z-nav__more" key={item.name}>
                    <button type="button" aria-haspopup="true">{item.name}</button>
                    <div className="z-nav__drop">
                      {item.children.map((c) => (
                        <Link key={c.path} to={c.path}>
                          {c.name}
                          <small>{c.note}</small>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink key={item.path} to={item.path} className={({ isActive }) => (isActive ? "is-active" : "")}>
                    {item.name}
                  </NavLink>
                )
              )}
            </nav>

            <div className="z-bar__cta">
              <button type="button" className="z-btn" onClick={() => setAsk(true)}>Book a studio visit</button>
              <a className="z-call" href="tel:+918800361361" aria-label="Call Zynna"><FaPhoneAlt size={14} /></a>
              <button
                type="button"
                className={`z-burger${menu ? " is-open" : ""}`}
                aria-label={menu ? "Close menu" : "Open menu"}
                aria-expanded={menu}
                onClick={() => setMenu((v) => !v)}
              >
                <span /><span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`z-menu${menu ? " is-open" : ""}`} aria-hidden={!menu}>
        {flat.map((n, i) => (
          <NavLink
            key={n.path}
            to={n.path}
            className={({ isActive }) => (isActive ? "is-active" : "")}
            style={{ transitionDelay: menu ? `${120 + i * 45}ms` : "0ms" }}
            tabIndex={menu ? 0 : -1}
          >
            {n.name}
          </NavLink>
        ))}
        <div className="z-menu__foot">
          <button type="button" className="z-btn" onClick={() => { setMenu(false); setAsk(true); }}>Book a studio visit</button>
          <a href="tel:+918800361361">+91 88003 61361</a>
          <a href="https://zynnaonline.in/" target="_blank" rel="noopener noreferrer">Zynna Online ↗</a>
          <a href="https://decorguildd.com/" target="_blank" rel="noopener noreferrer">Decor Guildd ↗</a>
        </div>
      </div>

      {ask && <EnquiryModal onClose={() => setAsk(false)} />}
    </>
  );
};

export default Header;
