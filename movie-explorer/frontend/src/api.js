import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});

export const register = (username, password) => API.post('/users/register', { username, password });
export const login = (username, password) => API.post('/users/login', { username, password });
export const searchMovies = (q) => API.get(`/movies/search?q=${encodeURIComponent(q)}`);
export const getSaved = (token) => API.get('/movies', { headers: { Authorization: `Bearer ${token}` } });
export const saveMovie = (movie, token) => API.post('/movies', movie, { headers: { Authorization: `Bearer ${token}` } });
export const updateMovie = (id, body, token) => API.put(`/movies/${id}`, body, { headers: { Authorization: `Bearer ${token}` } });
export const deleteMovie = (id, token) => API.delete(`/movies/${id}`, { headers: { Authorization: `Bearer ${token}` } });
