import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Adjust this to your actual API base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Add interceptors if needed (e.g., for auth)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
