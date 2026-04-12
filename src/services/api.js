import axios from 'axios'
import router from '../router'
import { userStore } from '@/stores/userStore'
import Cookies from 'js-cookie'

const api = axios.create({
  baseURL: 'http://localhost:3000/api/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token')
      userStore.clearUser()
      router.push('/login')
    }
    return Promise.reject(error)
  },
)

export default api
