// src/api/userApi.js
import axiosClient from "./axiosClient";

const userApi = {
  getUsers() {
    return axiosClient.get("/admin/users");
  },
  getUser(id) {
    return axiosClient.get(`/admin/users/${id}`);
  },
  createUser(data) {
    return axiosClient.post("/admin/users", data);
  },
  updateUser(id, data) {
    return axiosClient.put(`/admin/users/${id}`, data);
  },
  deleteUser(id) {
    return axiosClient.delete(`/admin/users/${id}`);
  },
  
  updateUserStatus(id, status) {
    return axiosClient.patch(`/admin/users/${id}/status`, { status });
  }
};

export default userApi;
