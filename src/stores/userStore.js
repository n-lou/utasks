import { reactive } from 'vue'

export const userStore = reactive({
  userId: null,
  username: null,
  isLoggedIn: false,

  setUser(userData) {
    this.userId = userData.id
    this.username = userData.username
    this.isLoggedIn = true
  },

  clearUser() {
    this.userId = null
    this.username = null
    this.isLoggedIn = false
  },
})
