"use client"

import { useState, useEffect } from "react"

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = () => {
    try {
      const isLoggedIn = localStorage.getItem("adminLoggedIn") === "true"
      const loginTime = localStorage.getItem("adminLoginTime")

      if (isLoggedIn && loginTime) {
        const currentTime = Date.now()
        const sessionDuration = 24 * 60 * 60 * 1000 // 24 hours in milliseconds

        // Check if session is still valid (24 hours)
        if (currentTime - Number.parseInt(loginTime) < sessionDuration) {
          setIsAuthenticated(true)
        } else {
          // Session expired
          logout()
        }
      }
    } catch (error) {
      console.error("Error checking auth status:", error)
    } finally {
      setLoading(false)
    }
  }

  const login = () => {
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem("adminLoggedIn")
    localStorage.removeItem("adminLoginTime")
    setIsAuthenticated(false)
  }

  return {
    isAuthenticated,
    loading,
    login,
    logout,
  }
}
