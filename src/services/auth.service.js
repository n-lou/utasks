import { userStore } from '@/stores/userStore'
import api from './api'
import Cookies from 'js-cookie'

export async function register(username) {
  const body = { username: username }
  try {
    const response = await api.post('/users/register', body)

    // If registration is successful, store the user data in the user store
    if (response.data.success) {
      Cookies.set('id', response.data.data.id, { expires: 7, sameSite: 'strict', secure: false })
      userStore.setUser(response.data.data.id)
    }
    return response.data
  } catch (error) {
    // Handle registration errors and return a user-friendly message
    return {
      success: false,
      message: error.response?.data.errors[0].message || 'Registration failed. Please try again.',
    }
  }
}
