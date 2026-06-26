import axios from 'axios';

const API = 'http://localhost:5000/api';

export const getTeachers = async () => {
  const response = await axios.get(`${API}/teachers`);
  return response.data;
};

export const getTeacherById = async (id) => {
  const response = await axios.get(`${API}/teachers/${id}`);
  return response.data;
};

export const updateTeacherProfile = async (data, token) => {
  const response = await axios.put(`${API}/teachers/profile`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getPendingTeachers = async (token) => {
  const response = await axios.get(`${API}/teachers/pending`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const approveTeacher = async (id, token) => {
  const response = await axios.put(`${API}/teachers/${id}/approve`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const rejectTeacher = async (id, token) => {
  const response = await axios.put(`${API}/teachers/${id}/reject`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getStats = async (token) => {
  const response = await axios.get(`${API}/teachers/stats`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};