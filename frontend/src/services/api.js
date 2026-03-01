import axios from 'axios'

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api',
})

export default api

// Attach token from localStorage automatically for non-SSR usage
api.interceptors.request.use(config => {
  try {
    const token = localStorage.getItem('token')
    if (token) config.headers['Authorization'] = `Bearer ${token}`
  } catch (err) {}
  return config
})
