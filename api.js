import axios from "axios";

// All website enquiries go to Zynna's own server (/api/enquiries on this site).
// It saves the lead in Zynna OS → Leads and emails the team.
export const API = {
  contact: "/api/enquiries",
};

const utm = () => {
  try {
    const q = new URLSearchParams(window.location.search);
    const saved = JSON.parse(sessionStorage.getItem("zynna-utm") || "{}");
    const now = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign"].map((k) => [k, q.get(k)]).filter(([, v]) => v));
    const all = { ...saved, ...now };
    sessionStorage.setItem("zynna-utm", JSON.stringify(all));
    return all;
  } catch {
    return {};
  }
};

export async function submitEnquiry(data) {
  const res = await axios.post(API.contact, {
    ...data,
    page: window.location.pathname,
    ...utm(),
  });
  try {
    window.gtag?.("event", "generate_lead", { form_location: window.location.pathname });
    window.fbq?.("track", "Lead");
  } catch { /* analytics is optional */ }
  return res;
}

// keep UTM tags from the landing page for the whole visit
if (typeof window !== "undefined") utm();
