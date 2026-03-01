import React, { createContext, useState, useEffect } from 'react'
import api from '../services/api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))

  // initialize user from localStorage if present
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user')
      if (raw) setUser(JSON.parse(raw))
    } catch (err) { /* ignore */ }
  }, [])

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      // Optionally decode token or fetch profile
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('user', JSON.stringify(data.user))
    return data
  }

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('user', JSON.stringify(data.user))
    return data
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('user')
  }

  // attach token to api
  useEffect(() => {
    api.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : ''
  }, [token])

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
