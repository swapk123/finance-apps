import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("fa_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const request = async (fn) => {
  try {
    const res = await fn();
    return res.data;
  } catch (err) {
    if (!err.response) throw new Error("Could not reach backend. Check VITE_API_URL in .env");
    const message = err.response?.data?.message || err.response?.data?.error || err.message;
    throw new Error(message);
  }
};

export default {
  // auth
  login: (payload) => request(() => api.post("/users/login", payload)),
  register: (payload) => request(() => api.post("/users/register", payload)),
  getProfile: () => request(() => api.get("/users/me")),

  // transactions
  getTransactions: (params) => request(() => api.get("/transactions", { params })),
  addTransaction: (payload) => request(() => api.post("/transactions", payload)),

  // dashboard & forecast
  getSummary: () => request(() => api.get("/dashboard/summary")),
  getForecast: () => request(() => api.get("/forecast")),

  // assistant/chat
  sendMessage: (payload) => request(() => api.post("/chat", payload)),

  // bank statement upload
  uploadStatement: (formData) =>
    api.post("/statements/upload/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }).then((res) => res.data),
};
