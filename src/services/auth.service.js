import api from './api'

export const authService = {
  async register(username) {
    const response = await api.post('/users/register', { username: username })
    if (response.data.token) {
      localStorage.setItem('user_token', response.data.token)
    }
    return response.data
  },

  async login(credentials) {
    const response = await api.post(`/users/login/${id}`)
    if (response.data.token) {
      localStorage.setItem('user_token', response.data.token)
    }
    return response.data
  },

  logout() {
    localStorage.removeItem('user_token')
    window.location.href = '/login'
  },

  isAuthenticated() {
    return !!localStorage.getItem('user_token')
  },
}
