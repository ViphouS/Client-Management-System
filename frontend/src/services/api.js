import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Sponsors API
export const sponsorsAPI = {
  getAll: (params) => api.get("/sponsors", { params }),
  getById: (id) => api.get(`/sponsors/${id}`),
  create: (data) => api.post("/sponsors", data),
  update: (id, data) => api.put(`/sponsors/${id}`, data),
  delete: (id) => api.delete(`/sponsors/${id}`),
  export: () => api.get("/sponsors/export", { responseType: "blob" }),
};

export default api;
