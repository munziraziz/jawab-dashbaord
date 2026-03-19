// src/api/userApi.js
import axiosClient from "./axiosClient";

const authApi = {
  login(data) {
    return axiosClient.post("/admin/login", data);
  },
   logout(data) {
    return axiosClient.post("/admin/logout");
  },
  forgotPassword(data) {
    return axiosClient.post("/admin/forgot-password", data); // Request reset code
  },
  resetPassword(data) {
    return axiosClient.post("/admin/reset-password", data);
  },
  getProfile() {
    return axiosClient.get("/auth/profile"); // Protected route
  }
};

export default authApi;
