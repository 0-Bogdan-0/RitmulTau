import axios from 'axios';

const API = 'http://localhost:5000/api';

export const getAvailabilities = async (teacherId) => {
  const response = await axios.get(`${API}/bookings/availabilities/${teacherId}`);
  return response.data;
};

export const createBooking = async (data, token) => {
  const response = await axios.post(`${API}/bookings`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getMyBookings = async (token) => {
  const response = await axios.get(`${API}/bookings/my`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const addAvailability = async (data, token) => {
  const response = await axios.post(`${API}/bookings/availabilities`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deleteAvailability = async (id, token) => {
  const response = await axios.delete(`${API}/bookings/availabilities/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const updateBookingStatus = async (id, status, token) => {
  const response = await axios.put(`${API}/bookings/${id}/status`, { status }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};