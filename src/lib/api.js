
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

// Upload a picture for the journal. It is stored on Zynna's own Vercel storage.
export async function uploadImage(file) {
  const res = await api.post(`/admin/upload?name=${encodeURIComponent(file.name)}`, file, {
    headers: { "Content-Type": file.type || "application/octet-stream" },
  });
  return res.data.url;
}
