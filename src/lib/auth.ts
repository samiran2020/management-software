// src/lib/auth.ts

export const isAuthenticated = () => {
  if (typeof window === 'undefined') {
    return false
  }

  return !!localStorage.getItem('token')
}

export const login = () => {
  localStorage.setItem('token', 'demo-token')
}

export const logout = () => {
  localStorage.removeItem('token')
}