import axios from 'axios';

const API = 'http://localhost:5000/api';

export const addReview = async (data, token) => {
  const response = await axios.post(`${API}/reviews`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getTeacherReviews = async (teacherId) => {
  const response = await axios.get(`${API}/reviews/${teacherId}`);
  return response.data;
};