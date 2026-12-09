import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

/* ---------------- page titles for Google and link previews ---------------- */
const SITE = "Zynna";
const PAGES = {
  "/": ["Zynna — Luxury curtains and furnishings, Gurgaon", "Made-to-measure curtains, upholstery and soft furnishings, designed in our DLF Phase III studio and made in our own workshop since 1970."],
  "/curtains": ["Made-to-measure curtains", "Sheers, drapes, blackouts and motorised curtains — measured, stitched and fitted by Zynna in Delhi NCR."],
  "/textiles": ["Zynna Textiles — fabric collections", "Upholstery, drapery and sheer fabrics from Zynna's own collections and international mills."],
  "/home": ["Zynna Home — cushions, throws and bedding", "Soft furnishings that finish a room: cushions, throws, bed linen and more from Zynna."],
  "/portfolio": ["Portfolio — hotels, homes and offices", "Selected Zynna projects for hotels, embassies, hospitals and private homes."],
  "/bespokes": ["Bespoke curtains and furnishings", "One-off designs, embroidery and finishes made to order in Zynna's workshop."],
  "/commercial": ["Commercial and hospitality projects", "Curtains, blinds and furnishings for hotels, offices and hospitals, delivered at scale."],
  "/vision": ["Why Zynna", "What sets Zynna apart: our own workshop, our own fabrics and fifty-five years of drapery."],
  "/journey": ["Our journey since 1970", "From Deepak Furnishings in 1970 to Zynna today."],
  "/leadership": ["Leadership", "The people who run Zynna."],
  "/contact": ["Contact and studio visits", "Visit the Zynna Experience & Design Centre, S-56/20, DLF Phase III, Gurgaon. Call +91 88003 61361."],
  "/blogs": ["Journal", "Notes on curtains, fabrics and furnishing a home from the Zynna studio."],
  "/consultancy/rsm": ["RSM — retail masterclass", "A masterclass for furnishing retailers by Zynna."],
  "/consultancy/rsd": ["RSD — Reteish Sharma Design", "Design and detailing studio for window treatments and interiors."],
  "/thank-you": ["Thank you", "We have your enquiry."],
};
const setMeta = (sel, attr, val) => {
  let el = document.head.querySelector(sel);
  if (!el) { el = document.createElement(sel.startsWith("link") ? "link" : "meta"); const [, k, v] = sel.match(/\[(\w+)="([^"]+)"\]/); el.setAttribute(k, v); document.head.appendChild(el); }
  el.setAttribute(attr, val);
};
function useSeo(pathname) {
  useEffect(() => {
    if (pathname.startsWith("/blogs/") || pathname.startsWith("/admin")) return; // blog posts set their own
    const [t, d] = PAGES[pathname] || [SITE, PAGES["/"][1]];
    document.title = pathname === "/" ? t : `${t} | ${SITE}`;
    setMeta('meta[name="description"]', "content", d);
    setMeta('meta[property="og:title"]', "content", document.title);
    setMeta('meta[property="og:description"]', "content", d);
    setMeta('link[rel="canonical"]', "href", "https://www.zynna.in" + (pathname === "/" ? "/" : pathname));
    const noindex = pathname === "/thank-you";
    setMeta('meta[name="robots"]', "content", noindex ? "noindex" : "index,follow");
  }, [pathname]);
}

/* ---------------- Google Analytics 4 + Meta Pixel (switched on by env IDs) ---------------- */
const GA = import.meta.env.VITE_GA4_ID;
const PIXEL = import.meta.env.VITE_META_PIXEL_ID;
let loaded = false;
function loadAnalytics() {
  if (loaded) return; loaded = true;
  if (GA) {
    const s = document.createElement("script"); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", GA, { send_page_view: false });
  }
  if (PIXEL) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq("init", PIXEL);
  }
}
function useAnalytics(pathname) {
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    loadAnalytics();
    window.gtag?.("event", "page_view", { page_path: pathname, page_title: document.title });
    window.fbq?.("track", "PageView");
  }, [pathname]);
}

/* ---------------- quiet reveal of large pictures and section headings ---------------- */
function useReveal(pathname) {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    // a clipped element never counts as visible, so watch its parent and reveal the child
    const owner = new WeakMap();
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) {
        (owner.get(e.target) || []).forEach((el) => el.classList.add("is-in"));
        owner.delete(e.target); io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    const watch = (el) => { const p = el.parentElement || el; owner.set(p, [...(owner.get(p) || []), el]); io.observe(p); };
    const scan = () => {
      const main = document.getElementById("z-page") || document.getElementById("root");
      main.querySelectorAll("img:not([data-no-reveal]):not(.z-reveal-img)").forEach((img) => {
        if (img.closest("header, footer, .z-hero, .z-modal, form")) return;
        const w = img.getBoundingClientRect().width;
        if (w < 220) return;
        img.classList.add("z-reveal-img"); watch(img);
      });
      main.querySelectorAll("section h2:not(.z-reveal-text), section h3:not(.z-reveal-text)").forEach((h) => {
        if (h.closest(".z-hero, .z-trust, .z-modal, form")) return;
        h.classList.add("z-reveal-text"); watch(h);
      });
    };
    const t = setTimeout(scan, 60);
    const mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(scan, 120); });
    mo.observe(document.getElementById("root"), { childList: true, subtree: true });
    return () => { clearTimeout(t); io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}

/* ---------------- linen veil between pages ---------------- */
function Veil({ pathname }) {
  const first = useRef(true);
  const [k, setK] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setK((v) => v + 1);
  }, [pathname]);
  if (!k) return null;
  return <div key={k} className="z-veil is-uncover" aria-hidden="true"><span /><span /><span /></div>;
}

export default function SiteEffects() {
  const { pathname } = useLocation();
  useSeo(pathname);
  useAnalytics(pathname);
  useReveal(pathname);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  if (pathname.startsWith("/admin")) return null;
  return <Veil pathname={pathname} />;
}
