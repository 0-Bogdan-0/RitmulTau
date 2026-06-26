import axios from 'axios';

const API = 'http://localhost:5000/api';

export const getAllTutorials = async () => {
  const response = await axios.get(`${API}/tutorials`);
  return response.data;
};

export const getMyTutorials = async (token) => {
  const response = await axios.get(`${API}/tutorials/my`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const createTutorial = async (data, token) => {
  const response = await axios.post(`${API}/tutorials`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deleteTutorial = async (id, token) => {
  const response = await axios.delete(`${API}/tutorials/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};