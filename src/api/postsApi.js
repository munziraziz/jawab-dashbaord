// src/api/postsApi.js
import axiosClient from "./axiosClient";

const postsApi = {
  getPosts(params = {}) {
    // Clean params to only include allowed ones
    const allowedParams = {
      page: params.page || 1,
      limit: params.limit || 10,
      search: params.search,
      status: params.status,
      sort: params.sort
    };
    
    // Remove undefined/null values
    const cleanedParams = Object.fromEntries(
      Object.entries(allowedParams).filter(([_, value]) => value != null)
    );
    
    return axiosClient.get("/admin/posts", { params: cleanedParams });
  },
  
  getPost(id) {
    return axiosClient.get(`/admin/posts/${id}`);
  },
  
  updatePostStatus(id, data) {
    return axiosClient.put(`/admin/posts/${id}/status`, data);
  },
  
  deletePost(id) {
    return axiosClient.delete(`/admin/posts/${id}`);
  },
  
  // Additional methods if your backend implements them
  createPost(data) {
    return axiosClient.post("/admin/posts", data);
  },
  
  updatePost(id, data) {
    return axiosClient.put(`/admin/posts/${id}`, data);
  }
};

export default postsApi;