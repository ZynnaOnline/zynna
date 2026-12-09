import { useEffect, useState } from "react";

/*
  "The drape" — the one opening moment of the site.
  Two linen panels with soft pleats cover the screen, the Zynna mark settles in,
  then the panels gather and draw back to the edges like a curtain on a track.
  Shown once per visit; skipped for reduced-motion; click anywhere to skip.
*/
const KEY = "zynna-intro-seen";

const seen = () => {
  try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; }
};
const markSeen = () => {
  try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked */ }
};

export default function Intro() {
  const [stage, setStage] = useState(() => {
    if (typeof window === "undefined") return "done";
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    return seen() || reduce || window.location.pathname.startsWith("/admin") ? "done" : "mark";
  });

  const run = stage !== "done";
  useEffect(() => {
    if (!run) return;
    document.documentElement.classList.add("z-intro-on");
    const t1 = setTimeout(() => setStage((s) => (s === "mark" ? "open" : s)), 1700);
    const t2 = setTimeout(() => { setStage("done"); markSeen(); }, 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (stage === "done") document.documentElement.classList.remove("z-intro-on");
  }, [stage]);

  if (stage === "done") return null;

  const skip = () => { setStage("done"); markSeen(); };

  return (
    <div className={`z-intro is-${stage}`} onClick={skip} role="presentation" aria-hidden="true">
      <div className="z-intro__panel z-intro__panel--l"><span /></div>
      <div className="z-intro__panel z-intro__panel--r"><span /></div>
      <div className="z-intro__mark">
        <img src="/images/zynna_think_curtains-_think_zynna_hyahqi.webp" alt="" />
        <i />
        <small>Since 1970</small>
      </div>
    </div>
  );
}
