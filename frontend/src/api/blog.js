import axios from 'axios';

const API = 'http://localhost:5000/api';

export const getAllPosts = async () => {
  const response = await axios.get(`${API}/blog`);
  return response.data;
};

export const getPostById = async (id) => {
  const response = await axios.get(`${API}/blog/${id}`);
  return response.data;
};

export const getMyPosts = async (token) => {
  const response = await axios.get(`${API}/blog/my`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const createPost = async (data, token) => {
  const response = await axios.post(`${API}/blog`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const updatePost = async (id, data, token) => {
  const response = await axios.put(`${API}/blog/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deletePost = async (id, token) => {
  const response = await axios.delete(`${API}/blog/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};