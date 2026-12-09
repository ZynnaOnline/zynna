import { useEffect, useRef, useState } from "react";

const NUMS = [
  { to: 1970, label: "Founded as Deepak Furnishings", plain: true },
  { to: 90, label: "Percent of production in our own workshop", pct: true },
  { to: 20000, label: "Sq ft experience and design centre", format: true },
];
const CLIENTS = ["Taj Hotels", "The Oberoi Group", "The American Embassy", "Apollo Hospitals"];

function Count({ to, plain, format, pct, run }) {
  const [v, setV] = useState(plain ? to : 0);
  useEffect(() => {
    if (!run || plain) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setV(to); return; }
    let raf; const t0 = performance.now(), dur = 1800;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      setV(Math.round(to * e));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to, plain]);
  return <b>{format ? v.toLocaleString("en-IN") : v}{pct ? "%" : ""}</b>;
}

export default function TrustBand() {
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="z-trust" ref={ref} aria-label="About Zynna">
      <div className="z-trust__in">
        <div className="z-trust__lead">
          <h2>Fifty-five years of drapery, one workshop.</h2>
          <p>
            Every Zynna curtain is measured on site, cut and stitched in our own unit, and fitted by our team —
            for homes in Delhi NCR and for hotels, embassies and hospitals across India.
          </p>
        </div>
        <div className="z-trust__nums">
          {NUMS.map((n) => (
            <div key={n.label}>
              <Count {...n} run={run} />
              <span>{n.label}</span>
            </div>
          ))}
        </div>
        <div className="z-trust__clients">
          <p>Trusted by</p>
          {CLIENTS.map((c) => <strong key={c}>{c}</strong>)}
        </div>
      </div>
    </section>
  );
}
