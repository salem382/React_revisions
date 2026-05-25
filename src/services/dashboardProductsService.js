// features/dashboard/products/services/dashboardProductsService.js
import api from "./api";

const dashboardProductsService = {
  getAll:  (params)     => api.get("/dashboard/products", { params }),
  getById: (id)         => api.get(`/dashboard/products/${id}`),
  create:  (data)       => api.post("/dashboard/products", data),
  update:  (id, data)   => api.put(`/dashboard/products/${id}`, data),
  delete:  (id)         => api.delete(`/dashboard/products/${id}`),
};

export default dashboardProductsService;