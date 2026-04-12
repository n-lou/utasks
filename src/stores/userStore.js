import { reactive } from 'vue'
import Cookies from 'js-cookie'
import { getUserInfo } from '@/services/auth.service'

export const userStore = reactive({
  userId: null,
  isLoggedIn: false,
  username: null,
  isInitialized: false,

  async fetchUser() {
    //Get the token from cookies
    const token = Cookies.get('token')

    //If no token is found, the user is not logged in, so we can set the state accordingly and return
    if (!token) {
      this.isInitialized = true
      return
    }

    //If a token is found, we can attempt to fetch the user information using the token
    try {
      const response = await getUserInfo()
      this.setUser(response.data)
    } catch (error) {
      Cookies.remove('token')
      this.clearUser()
    } finally {
      this.isInitialized = true
    }
  },

  setUser(user) {
    this.userId = user.id
    this.username = user.username
    this.isLoggedIn = true
  },

  clearUser() {
    this.userId = null
    this.username = null
    this.isLoggedIn = false
  },
})
