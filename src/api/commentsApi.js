// src/api/commentsApi.js
import axiosClient from "./axiosClient";

const commentsApi = {
  getComments(params = {}) {
    return axiosClient.get("/admin/comments", { params });
  },
  
  getComment(id) {
    return axiosClient.get(`/admin/comments/${id}`);
  },
  
  deleteComment(id) {
    return axiosClient.delete(`/admin/comments/${id}`);
  },
  
  // Note: The API docs only mention GET and DELETE for comments
  // Add these if your backend implements them:
  updateComment(id, data) {
    return axiosClient.put(`/admin/comments/${id}`, data);
  },
  
  approveComment(id) {
    return axiosClient.patch(`/admin/comments/${id}/approve`);
  },
  
  reportComment(id) {
    return axiosClient.post(`/admin/comments/${id}/report`);
  }
};

export default commentsApi;