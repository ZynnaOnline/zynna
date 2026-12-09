import axios from "axios";

const BaseUrl = "https://zserver-9qvs.onrender.com";

export const API = {
  contact: `${BaseUrl}/api/enquiries`,
};

// Every website enquiry is also sent to the Leads inbox in Zynna OS.
// It goes out alongside the usual email, so a lead still lands in the OS
// even if the email server is slow or down.
const ZYNNA_OS_LEADS =
  "https://zynna-os.vercel.app/api/hub/in/Ezw7Irzj7arvUTSGP3fcifzJ";

const sendToZynnaOS = (data) => {
  try {
    if (!data || typeof data !== "object") return;
    fetch(ZYNNA_OS_LEADS, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        source: "Website",
        brand: "Zynna",
        campaign: "zynna.in" + (window.location?.pathname || ""),
      }),
    }).catch(() => {});
  } catch {
    /* never block the enquiry form */
  }
};

axios.interceptors.request.use((config) => {
  if (config.url === API.contact && config.method === "post") {
    sendToZynnaOS(config.data);
  }
  return config;
});
