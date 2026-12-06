import api from "./axios";

export const authApi = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
};

export const mealApi = {
  list: (params) => api.get("/meals", { params }),
  categories: () => api.get("/categories"),
};

export const orderApi = {
  place: (data) => api.post("/orders", data),
  mine: () => api.get("/orders/my"),
  cancel: (id) => api.patch(`/orders/${id}/cancel`),
};

export const adminApi = {
  addMeal: (data) => api.post("/admin/meals", data),
  updateMeal: (id, data) => api.put(`/admin/meals/${id}`, data),
  deleteMeal: (id) => api.delete(`/admin/meals/${id}`),
  addCategory: (data) => api.post("/admin/categories", data),
  orders: () => api.get("/admin/orders"),
  setOrderStatus: (id, status) => api.patch(`/admin/orders/${id}/status`, { status }),
};
