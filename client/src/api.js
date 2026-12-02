import axios from 'axios';

export const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, ''),
  timeout: 10000,
});

export async function getBooks({ genreId, search, sort, signal } = {}) {
  const params = {};
  if (genreId) params.genreId = genreId;
  if (search) params.search = search;
  if (sort) params.sort = sort;
  const { data } = await api.get('/books', { params, signal });
  return data;
}

export async function getBook(id, signal) {
  const { data } = await api.get(`/books/${encodeURIComponent(id)}`, { signal });
  return data;
}

export async function getGenres() {
  const { data } = await api.get('/genres');
  return data;
}

/* ---------- Auth + bookings (added) ---------- */

// Attach the JWT to every request when the user is logged in.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Nest validation errors can come back as an array of messages.
export function errorMessage(err, fallback = 'Something went wrong. Please try again.') {
  const msg = err?.response?.data?.message;
  if (Array.isArray(msg)) return msg.join('. ');
  return msg || fallback;
}

export function saveSession(data, fallbackUser = {}) {
  // Nest usually returns { access_token }, but accept other common names too.
  const token = data?.access_token ?? data?.accessToken ?? data?.token;
  if (!token) throw new Error('The server did not return a token.');
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(data.user ?? fallbackUser));
  return data.user ?? fallbackUser;
}

export function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
}

export async function login(credentials) {
  const { data } = await api.post('/auth/login', credentials);
  return data;
}

export async function register(details) {
  const { data } = await api.post('/auth/register', details);
  return data;
}

export async function createBooking(booking) {
  const { data } = await api.post('/bookings', booking);
  return data;
}
