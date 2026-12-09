import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  { src: "/images/a_generate_a_image_in_.webp", alt: "Floor-length curtains in a living room" },
  { src: "/images/whatsapp_image_2026-04-29_at_4-08-44_pm_gt4tlh.webp", alt: "Zynna fabric collection" },
  { src: "/images/zynna_home--_kvwaka.webp", alt: "Bedroom styled with Zynna furnishings" },
  { src: "/images/chatgpt_image_aug_8_2026_12_12_19_pm.webp", alt: "Sheer embroidered curtain" },
  { src: "/images/chatgpt_image_aug_7_2026_05_24_37_pm.webp", alt: "Drapery in a dark-panelled room" },
];
const HOLD = 6500;

export default function Hero() {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  const [tick, setTick] = useState(0);
  const timer = useRef();

  // start the headline once the opening drape (if any) has drawn back
  useEffect(() => {
    const start = () => setReady(true);
    if (document.documentElement.classList.contains("z-intro-on")) {
      const t = setTimeout(start, 2150);
      return () => clearTimeout(t);
    }
    const t = setTimeout(start, 120);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setI((v) => (v + 1) % SLIDES.length); setTick((t) => t + 1); }, HOLD);
    return () => clearTimeout(timer.current);
  }, [i, ready]);

  const tx = useRef(null);
  const go = (d) => { setI((v) => (v + d + SLIDES.length) % SLIDES.length); setTick((t) => t + 1); };

  return (
    <section className={`z-hero${ready ? " is-ready" : ""}`} aria-label="Zynna"
      onTouchStart={(e) => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (tx.current == null) return; const d = tx.current - e.changedTouches[0].clientX; if (Math.abs(d) > 45) go(d > 0 ? 1 : -1); tx.current = null; }}>
      {SLIDES.map((s, n) => (
        <div key={s.src} className={`z-hero__slide${n === i ? " is-on" : ""}`} aria-hidden={n !== i}>
          <img src={s.src} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} fetchpriority={n === 0 ? "high" : "auto"} data-no-reveal />
        </div>
      ))}

      <div className="z-hero__copy">
        <p className="z-hero__kicker">
          Curtains, upholstery and soft furnishings — designed in our Gurgaon studio and made in our own workshop since 1970.
        </p>
        <h1>
          <span><em>Tailored</em></span>
          <span><em>to the room.</em></span>
        </h1>
        <div className="z-hero__acts">
          <button type="button" className="z-btn z-btn--light" data-enquire>Book a studio visit</button>
          <Link to="/curtains" className="z-btn z-btn--light" style={{ borderColor: "transparent" }}>See the curtains</Link>
        </div>
      </div>

      <div className="z-hero__nav">
        <button type="button" onClick={() => go(-1)} aria-label="Previous picture">‹</button>
        <span>{String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}</span>
        <span className="z-hero__bar">{ready && <i key={tick} />}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next picture">›</button>
      </div>
    </section>
  );
}
