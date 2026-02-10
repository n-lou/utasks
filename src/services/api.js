import axios from 'axios'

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
      // ex: redirection login
      console.error('Non authorisé')
    }
    return Promise.reject(error)
  },
)

export default api
