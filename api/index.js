// Zynna website server — runs on Zynna's own Vercel.
// Replaces the old Render server (zserver): enquiries, the journal (blog) and the journal admin.
//
// Settings (Vercel → zynna-website → Environment Variables):
//   ZYNNA_OS_LEAD_URL   Zynna OS lead link (Connections → Website & other lead sources)
//   RESEND_API_KEY      email sending (added by the Resend integration)
//   MAIL_TO             who gets each enquiry, comma separated
//   MAIL_FROM           sender, e.g. "Zynna Website <website@zynna.in>"
//   ADMIN_SECRET        signs journal-admin sessions
//   ZYNNA_OS_URL        Zynna OS address, used to check journal-admin logins
//   BLOB_READ_WRITE_TOKEN  added when the Blob store (zynna-website-files) is connected
import crypto from "node:crypto";
import { readFileSync } from "node:fs";
import { put, head } from "@vercel/blob";

// the store is public (journal pictures must load for everyone), so the posts file — which holds drafts —
// sits under a path nobody can guess, derived from ADMIN_SECRET
const POSTS = () => `website/journal/${crypto.createHash("sha256").update("posts:" + (process.env.ADMIN_SECRET || "")).digest("hex").slice(0, 32)}/posts.json`;
const OS = process.env.ZYNNA_OS_URL || "https://zynna-os.vercel.app";

/* ---------------- helpers ---------------- */
const send = (res, code, obj, headers = {}) => {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  res.end(JSON.stringify(obj));
};
const raw = (req) =>
  Buffer.isBuffer(req.body) ? Promise.resolve(req.body)
  : new Promise((ok, no) => { const c = []; let n = 0; req.on("data", (d) => { n += d.length; if (n > 8e6) { no(new Error("File too large")); req.destroy(); } else c.push(d); }); req.on("end", () => ok(Buffer.concat(c))); req.on("error", no); });
const json = async (req) => {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) return req.body;
  const b = await raw(req); try { return JSON.parse(b.toString("utf8") || "{}"); } catch { return {}; }
};
const clip = (v, n = 300) => (v == null ? "" : String(v).slice(0, n).trim());
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slugify = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 90);

/* ---------------- journal storage ---------------- */
let seed;
const loadSeed = () => { try { seed ||= JSON.parse(readFileSync(new URL("./_seed/posts.json", import.meta.url), "utf8")); } catch { seed = { blogs: [] }; } return structuredClone(seed); };
async function loadPosts() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return loadSeed();
  let meta;
  try { meta = await head(POSTS()); }
  catch (e) { if (/not.?found|404|does not exist/i.test(String(e?.name + " " + e?.message))) return loadSeed(); throw e; }
  const r = await fetch(meta.url + "?v=" + Date.now(), { cache: "no-store" });
  if (!r.ok) throw new Error("Could not read the journal (" + r.status + ")");
  return r.json();
}
async function savePosts(d) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("Journal storage is not connected yet");
  await put(POSTS(), JSON.stringify(d), { access: "public", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 });
}
const publicPost = (b) => { const { _drafts, ...o } = b; return o; };

/* ---------------- admin session ---------------- */
const SECRET = () => process.env.ADMIN_SECRET || "";
const sign = (o) => { const b = Buffer.from(JSON.stringify(o)).toString("base64url"); return b + "." + crypto.createHmac("sha256", SECRET()).update(b).digest("base64url"); };
const unsign = (t) => {
  if (!t || !SECRET()) return null; const [b, s] = t.split(".");
  const want = crypto.createHmac("sha256", SECRET()).update(b || "").digest("base64url");
  if (!s || s.length !== want.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want))) return null;
  try { const o = JSON.parse(Buffer.from(b, "base64url").toString()); return o.exp > Date.now() ? o : null; } catch { return null; }
};
const cookieOf = (req) => Object.fromEntries((req.headers.cookie || "").split(";").map((x) => x.trim().split("=")).filter((a) => a[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join("="))]));
const sessionCookie = (v, age) => `zadm=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
const admin = (req) => unsign(cookieOf(req).zadm);

/* ---------------- enquiries ---------------- */
const hits = new Map();
const tooMany = (ip) => { const now = Date.now(); const a = (hits.get(ip) || []).filter((t) => now - t < 10 * 60e3); a.push(now); hits.set(ip, a); return a.length > 6; };

async function sendMail(lead) {
  const key = process.env.RESEND_API_KEY; const to = (process.env.MAIL_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !to.length) return { ok: false, why: "email not set up" };
  const rows = [["Name", lead.name], ["Phone", lead.phone], ["Email", lead.email], ["Requirement", lead.message], ["Page", lead.page], ["Campaign", [lead.utm_source, lead.utm_campaign].filter(Boolean).join(" / ")]]
    .filter(([, v]) => v);
  const html = `<div style="font-family:Arial,sans-serif;color:#241d1a;max-width:560px">
    <p style="color:#832a32;font-size:13px;margin:0 0 6px">New enquiry from zynna.in</p>
    <h2 style="font-family:Georgia,serif;font-weight:400;margin:0 0 18px">${esc(lead.name || lead.phone)}</h2>
    <table style="border-collapse:collapse;width:100%;font-size:14px">${rows.map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;color:#85776b;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:8px 0;border-bottom:1px solid #eee">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>
    <p style="font-size:13px;color:#85776b;margin-top:18px">This lead is already in Zynna OS → Leads.${lead.phone ? ` <a href="https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}">WhatsApp ${esc(lead.name || "them")}</a>` : ""}</p></div>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.MAIL_FROM || "Zynna Website <website@zynna.in>", to, reply_to: lead.email || undefined, subject: `New website enquiry — ${lead.name || lead.phone}`, html }),
    signal: AbortSignal.timeout(10000),
  });
  return { ok: r.ok, why: r.ok ? "" : (await r.text()).slice(0, 200) };
}
async function toOS(lead) {
  const u = process.env.ZYNNA_OS_LEAD_URL; if (!u) return { ok: false, why: "OS link not set" };
  const r = await fetch(u, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: lead.name, phone: lead.phone, email: lead.email, message: lead.message, source: lead.utm_source ? `Website · ${lead.utm_source}` : "Website", campaign: lead.utm_campaign || `zynna.in${lead.page || ""}`, brand: "Zynna" }),
    signal: AbortSignal.timeout(10000),
  });
  return { ok: r.ok, why: r.ok ? "" : String(r.status) };
}
async function enquiry(req, res) {
  const b = await json(req);
  if (b.website || b.company_url) return send(res, 200, { success: true }); // bot trap
  const lead = { name: clip(b.fullName || b.name, 120), phone: clip(b.phone, 30), email: clip(b.email, 160), message: clip(b.message, 3000), page: clip(b.page, 120),
    utm_source: clip(b.utm_source, 80), utm_campaign: clip(b.utm_campaign, 120) };
  if (!lead.name) return send(res, 400, { success: false, message: "Please add your name." });
  if (lead.phone.replace(/\D/g, "").length < 10 && !/^\S+@\S+\.\S+$/.test(lead.email)) return send(res, 400, { success: false, message: "Please add a 10-digit phone number or an email address." });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  if (ip && tooMany(ip)) return send(res, 429, { success: false, message: "Too many enquiries from this connection. Please call +91 88003 61361." });
  const [os, mail] = await Promise.allSettled([toOS(lead), sendMail(lead)]);
  const okOS = os.status === "fulfilled" && os.value.ok, okMail = mail.status === "fulfilled" && mail.value.ok;
  if (!okOS || !okMail) console.error("enquiry", { os: os.value || String(os.reason), mail: mail.value || String(mail.reason) });
  if (!okOS && !okMail) return send(res, 502, { success: false, message: "We couldn't send that just now. Please call +91 88003 61361 or WhatsApp us." });
  return send(res, 200, { success: true, message: "Thank you. We have your enquiry." });
}

/* ---------------- router ---------------- */
export default async function handler(req, res) {
  const u = new URL(req.url, "http://x");
  const path = (u.searchParams.get("path") || u.pathname.replace(/^\/api\/?/, "")).replace(/^\/+|\/+$/g, "");
  const seg = path.split("/").filter(Boolean), m = req.method;
  try {
    if (seg[0] === "health") return send(res, 200, { ok: true, blob: !!process.env.BLOB_READ_WRITE_TOKEN, mail: !!process.env.RESEND_API_KEY, os: !!process.env.ZYNNA_OS_LEAD_URL });
    if (seg[0] === "enquiries" && m === "POST") return enquiry(req, res);

    // public journal
    if (seg[0] === "blogs" && m === "GET") {
      const d = await loadPosts(); const live = d.blogs.filter((b) => b.status === "published").sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
      res.setHeader("CDN-Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
      if (!seg[1]) return send(res, 200, { success: true, blogs: live.map(publicPost) }, { "Cache-Control": "public, max-age=0, s-maxage=60" });
      const b = live.find((x) => x.slug === decodeURIComponent(seg[1]));
      return b ? send(res, 200, { success: true, blog: publicPost(b) }) : send(res, 404, { success: false, message: "Post not found" });
    }

    // journal admin
    if (seg[0] === "admin") {
      if (seg[1] === "login" && m === "POST") {
        if (!SECRET()) return send(res, 503, { message: "Admin sign-in is not set up yet." });
        const { email = "", password = "" } = await json(req);
        const r = await fetch(`${OS}/api/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, pw: password }), signal: AbortSignal.timeout(10000) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.user) return send(res, 401, { message: j.error || "Email or password is incorrect" });
        const ok = j.user.role === "Director" || /marketing/i.test(j.user.dept || "");
        if (!ok) return send(res, 403, { message: "Only directors and the marketing team can edit the journal." });
        const tok = sign({ id: j.user.id, name: j.user.name, email: j.user.email, exp: Date.now() + 14 * 864e5 });
        return send(res, 200, { success: true, admin: { name: j.user.name, email: j.user.email } }, { "Set-Cookie": sessionCookie(tok, 14 * 86400) });
      }
      if (seg[1] === "logout") return send(res, 200, { success: true }, { "Set-Cookie": sessionCookie("", 0) });
      const me = admin(req);
      if (!me) return send(res, 401, { message: "Please sign in" });
      if (seg[1] === "me") return send(res, 200, { success: true, admin: { name: me.name, email: me.email } });

      const d = await loadPosts();
      if (seg[1] === "dashboard") return send(res, 200, { success: true, stats: { total: d.blogs.length, published: d.blogs.filter((b) => b.status === "published").length, drafts: d.blogs.filter((b) => b.status !== "published").length } });

      if (seg[1] === "upload" && m === "POST") {
        const name = clip(u.searchParams.get("name") || "image", 80).replace(/[^\w.-]+/g, "-");
        const type = String(req.headers["content-type"] || "");
        if (!/^image\//.test(type)) return send(res, 400, { message: "Upload a picture (JPG, PNG or WebP)." });
        const buf = await raw(req);
        const blob = await put(`website/journal/images/${Date.now().toString(36)}-${name}`, buf, { access: "public", contentType: type, addRandomSuffix: true });
        return send(res, 200, { success: true, url: blob.url });
      }

      if (seg[1] === "blogs") {
        if (m === "GET" && !seg[2]) return send(res, 200, { success: true, blogs: d.blogs.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))) });
        const clean = (b, old = {}) => {
          const o = { ...old };
          for (const k of ["title", "excerpt", "featuredImage", "category", "author"]) if (b[k] !== undefined) o[k] = clip(b[k], k === "excerpt" ? 600 : 300);
          if (b.content !== undefined) o.content = String(b.content).slice(0, 400000);
          if (b.readTime !== undefined) o.readTime = Math.max(1, Math.min(60, Number(b.readTime) || 1));
          if (b.seo) o.seo = { metaTitle: clip(b.seo.metaTitle, 120), metaDescription: clip(b.seo.metaDescription, 300), keywords: (Array.isArray(b.seo.keywords) ? b.seo.keywords : []).map((k) => clip(k, 40)).slice(0, 20) };
          o.status = b.status === "published" ? "published" : "draft";
          o.slug = slugify(b.slug || o.slug || o.title);
          if (o.status === "published" && !o.publishedAt) o.publishedAt = new Date().toISOString();
          o.updatedAt = new Date().toISOString(); o.updatedBy = me.name;
          return o;
        };
        if (m === "POST" && !seg[2]) {
          const b = await json(req); if (!clip(b.title)) return send(res, 400, { message: "Add a title." });
          const o = clean(b, { _id: crypto.randomBytes(12).toString("hex"), createdAt: new Date().toISOString(), author: "Zynna" });
          if (d.blogs.some((x) => x.slug === o.slug)) o.slug += "-" + o._id.slice(0, 4);
          d.blogs.push(o); await savePosts(d); return send(res, 200, { success: true, blog: o });
        }
        const i = d.blogs.findIndex((x) => x._id === seg[2]); if (i < 0) return send(res, 404, { message: "Post not found" });
        if (m === "PUT") {
          const o = clean(await json(req), d.blogs[i]);
          if (d.blogs.some((x, n) => n !== i && x.slug === o.slug)) o.slug += "-" + o._id.slice(0, 4);
          d.blogs[i] = o; await savePosts(d); return send(res, 200, { success: true, blog: o });
        }
        if (m === "DELETE") { d.blogs.splice(i, 1); await savePosts(d); return send(res, 200, { success: true }); }
      }
    }
    return send(res, 404, { message: "Not found" });
  } catch (e) {
    console.error("api", e);
    return send(res, 500, { message: "Something went wrong on our side. Please try again." });
  }
}
