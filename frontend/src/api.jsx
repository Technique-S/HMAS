import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://hazard-aware.onrender.com/api',
  withCredentials: true // CRUCIAL: Forces browser to send/receive cookies
});