import { userStore } from '@/stores/userStore'
import api from './api'
import Cookies from 'js-cookie'

export async function register(username, password) {
  const body = { username: username, password: password }
  try {
    const response = await api.post('auth/register', body)

    // If registration is successful, store the user data in the user store
    if (response.data.success) {
      Cookies.set('token', response.data.token, { expires: 7, sameSite: 'strict', secure: false })
      userStore.setUser(response.data.data)
    }
    return response.data
  } catch (error) {
    // Handle registration errors and return a user-friendly message
    return {
      success: false,
      message: error.response?.data.message || 'Registration failed. Please try again.',
    }
  }
}

export async function login(username, password) {
  const body = { username: username, password: password }
  try {
    const response = await api.post('auth/login', body)

    // If registration is successful, store the user data in the user store
    if (response.data.success) {
      Cookies.set('token', response.data.token, { expires: 7, sameSite: 'strict', secure: false })
      userStore.setUser(response.data.data)
    }
    return response.data
  } catch (error) {
    // Handle registration errors and return a user-friendly message
    return {
      success: false,
      message: 'Authentification failed. Please try again.',
    }
  }
}

export async function getUserInfo() {
  try {
    const response = await api.get('auth/tokenInfo')

    return response.data
  } catch (error) {
    // Handle registration errors and return a user-friendly message
    return {
      success: false,
      message: 'Token error. Please try again.',
    }
  }
}

export async function logout() {
  await api.post('auth/logout')
}
