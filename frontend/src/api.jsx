import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://harm-aware-system.onrender.com',
  withCredentials: true // CRUCIAL: Forces browser to send/receive cookies
});