
// src/api/communitiesApi.js
import axiosClient from "./axiosClient";

const communitiesApi = {
  getCommunities(params = {}) {
    return axiosClient.get("/admin/communities", { params });
  },
  
  getCommunity(id) {
    return axiosClient.get(`/admin/communities/${id}`);
  },
  
  createCommunity(data) {
    return axiosClient.post("/admin/communities", data);
  },
  
  updateCommunity(id, data) {
    return axiosClient.put(`/admin/communities/${id}`, data);
  },
  
  deleteCommunity(id) {
    return axiosClient.delete(`/admin/communities/${id}`);
  },
  
  updateCommunityStatus(id, is_active) {
    return axiosClient.put(`/admin/communities/${id}/status`, { is_active });
  }
};

export default communitiesApi;