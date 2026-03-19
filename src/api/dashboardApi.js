// src/api/dashboardApi.js
import axiosClient from "./axiosClient";

const dashboardApi = {
  getDashboardStats() {
    return axiosClient.get("/admin/dashboard/stats");
  },
  // You can add more dashboard-related API calls here
  // getDailyActiveUsers() {
  //   return axiosClient.get("/admin/dashboard/dau");
  // },
  // getMonthlyStats() {
  //   return axiosClient.get("/admin/dashboard/monthly");
  // }
};

export default dashboardApi;