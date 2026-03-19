// src/api/topicsApi.js
import axiosClient from "./axiosClient";

const topicsApi = {
  getTopics(params = {}) {
    return axiosClient.get("/admin/topics");
  },
  
  getTopic(id) {
    return axiosClient.get(`/admin/topics/${id}`);
  },
  
  createTopic(data) {
    return axiosClient.post("/admin/topics", data);
  },
  
  updateTopic(id, data) {
    return axiosClient.put(`/admin/topics/${id}`, data);
  },
  
  deleteTopic(id) {
    return axiosClient.delete(`/admin/topics/${id}`);
  },
  
  toggleTopicVisibility(id, hidden) {
    return axiosClient.patch(`/admin/topics/${id}/visibility`, { hidden });
  },
  
  toggleTopicPin(id, pinned) {
    return axiosClient.patch(`/admin/topics/${id}/pin`, { pinned });
  },
  
  reportTopic(id) {
    return axiosClient.post(`/admin/topics/${id}/report`);
  },
  
  getTopicAnalytics(id) {
    return axiosClient.get(`/admin/topics/${id}/analytics`);
  }
};

export default topicsApi;