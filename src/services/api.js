import axios from 'axios'
import router from '../router'
import { userStore } from '@/stores/userStore'
import Cookies from 'js-cookie'

const api = axios.create({
  baseURL: 'https://utasks-026af75f15a3.herokuapp.com/api/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('id')
      userStore.clearUser()
      router.push('/login')
    }
    return Promise.reject(error)
  },
)

export default api
