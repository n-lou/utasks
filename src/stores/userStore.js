import { reactive } from 'vue'

//TO REMOVE
const testId = '69b655c55f053bfa300e147a'

export const userStore = reactive({
  userId: null,
  isLoggedIn: false,

  setUser(id) {
    this.userId = id
    this.isLoggedIn = true
  },

  clearUser() {
    this.userId = null
    this.isLoggedIn = false
  },
})
