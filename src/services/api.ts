import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authApi = {
  register: (data: { fullName: string; email: string; password: string }) =>
    api.post("/auth/register", data),

  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data),

  getMe: () => api.get("/auth/me"),

  // Returns { url: string } — redirect user to this URL
  getGoogleAuthUrl: () => api.get("/auth/google"),
};

// Dashboard endpoints
export const dashboardApi = {
  getStats: () => api.get("/exchange/stats"),

  getHistory: (status?: string, page?: number) => {
    const params = new URLSearchParams();
    if (status) params.append("status", status);
    if (page) params.append("page", page.toString());
    return api.get(`/exchange/history?${params.toString()}`);
  },

  getTransactionById: (id: string) => api.get(`/exchange/history/${id}`),
};

// Exchange endpoints
export const exchangeApi = {
  createRequest: (data: {
    denomination: number;
    quantity: number;
    locationId: string;
  }) => api.post("/exchange/request", data),

  getRates: () => api.get("/exchange/rates"),
};

export default api;
