import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fa_user'))
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // optional: try to refresh profile
    const token = localStorage.getItem('fa_token')
    if (token && !user) {
      api.getProfile()
        .then((data) => {
          setUser(data.user || data)
          localStorage.setItem('fa_user', JSON.stringify(data.user || data))
        })
        .catch(() => {
          localStorage.removeItem('fa_token')
          localStorage.removeItem('fa_user')
        })
    }
  }, [])

  const login = async (credentials) => {
    setLoading(true)
    const data = await api.login(credentials)
    // expected backend: { token, user }
    const token = data.token || data.accessToken || data
    const userData = data.user || data.userProfile || null

    if (typeof token === 'string') {
      localStorage.setItem('fa_token', token)
    } else if (data.token) {
      localStorage.setItem('fa_token', data.token)
    }

    if (userData) {
      setUser(userData)
      localStorage.setItem('fa_user', JSON.stringify(userData))
    }

    setLoading(false)
    navigate('/dashboard')
  }

  const register = async (payload) => {
    setLoading(true)
    const data = await api.register(payload)
    setLoading(false)
    return data
  }

  const logout = () => {
    localStorage.removeItem('fa_token')
    localStorage.removeItem('fa_user')
    setUser(null)
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
