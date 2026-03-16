'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AuthContext = createContext()

const API_BASE_URL = 'http://localhost:5000/api'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [initialized, setInitialized] = useState(false)

  // Setup axios interceptor for automatic token refresh
  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config

        if (error.response?.status === 401 && 
            (error.response?.data?.code === 'TOKEN_EXPIRED' || 
             error.response?.data?.error === 'Token has expired.') &&
            !originalRequest._retry) {
          
          originalRequest._retry = true

          try {
            const refreshToken = localStorage.getItem('refresh_token')
            if (refreshToken) {
              const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
                refresh_token: refreshToken
              })

              const { access_token, refresh_token: newRefreshToken } = response.data
              
              localStorage.setItem('auth_token', access_token)
              localStorage.setItem('refresh_token', newRefreshToken)
              
              // Retry original request with new token
              originalRequest.headers.Authorization = `Bearer ${access_token}`
              return axios(originalRequest)
            }
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError)
            logout()
            return Promise.reject(refreshError)
          }
        }

        // If token is invalid or other auth error
        if (error.response?.status === 401) {
          logout()
        }

        return Promise.reject(error)
      }
    )

    return () => {
      axios.interceptors.request.eject(requestInterceptor)
      axios.interceptors.response.eject(responseInterceptor)
    }
  }, [])

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem('auth_token')
        const userData = localStorage.getItem('user_data')
        
        if (token && userData) {
          // Verify token is still valid
          try {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
            const response = await axios.get(`${API_BASE_URL}/auth/me`)
            
            if (response.data.success) {
              setUser(response.data.user)
            } else {
              // Token invalid, clear storage
              localStorage.removeItem('auth_token')
              localStorage.removeItem('refresh_token')
              localStorage.removeItem('user_data')
            }
          } catch (error) {
            console.error('Token validation failed:', error)
            // Clear invalid token
            localStorage.removeItem('auth_token')
            localStorage.removeItem('refresh_token')
            localStorage.removeItem('user_data')
            delete axios.defaults.headers.common['Authorization']
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
      } finally {
        setInitialized(true)
      }
    }

    initializeAuth()
  }, [])

  const login = async (email, password) => {
    try {
      setLoading(true)
      
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password
      })

      const { access_token, refresh_token, user: userData } = response.data
      
      // Store tokens and user data
      localStorage.setItem('auth_token', access_token)
      localStorage.setItem('refresh_token', refresh_token)
      localStorage.setItem('user_data', JSON.stringify(userData))
      
      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
      
      setUser(userData)
      toast.success('Welcome back! Login successful')
      return true
      
    } catch (error) {
      const message = error.response?.data?.error || 'Login failed'
      toast.error(message)
      return false
    } finally {
      setLoading(false)
    }
  }

  const register = async (username, email, password) => {
    try {
      setLoading(true)
      
      const response = await axios.post(`${API_BASE_URL}/auth/register`, {
        username,
        email,
        password
      })

      const { access_token, refresh_token, user: userData } = response.data
      
      // Store tokens and user data
      localStorage.setItem('auth_token', access_token)
      localStorage.setItem('refresh_token', refresh_token)
      localStorage.setItem('user_data', JSON.stringify(userData))
      
      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
      
      setUser(userData)
      toast.success('Account created successfully! Welcome to Shopy4Kart')
      return true
      
    } catch (error) {
      const message = error.response?.data?.error || 'Registration failed'
      toast.error(message)
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    // Clear storage
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user_data')
    
    // Remove axios header
    delete axios.defaults.headers.common['Authorization']
    
    setUser(null)
    toast.success('Logged out successfully')
  }

  // Validate current session
  const validateSession = async () => {
    try {
      const token = localStorage.getItem('auth_token')
      if (!token) return false

      const response = await axios.get(`${API_BASE_URL}/auth/me`)
      if (response.data.success) {
        setUser(response.data.user)
        return true
      }
      return false
    } catch (error) {
      console.error('Session validation failed:', error)
      return false
    }
  }

  // Force refresh user data
  const refreshUserData = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/me`)
      if (response.data.success) {
        setUser(response.data.user)
        localStorage.setItem('user_data', JSON.stringify(response.data.user))
        return true
      }
      return false
    } catch (error) {
      console.error('Failed to refresh user data:', error)
      return false
    }
  }

  const value = {
    user,
    loading,
    initialized,
    login,
    register,
    logout,
    validateSession,
    refreshUserData,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}