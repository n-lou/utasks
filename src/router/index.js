import { createRouter, createWebHistory } from 'vue-router'
import BoardView from '@/views/BoardView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import { userStore } from '@/stores/userStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: BoardView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
      meta: { hideNavbar: true },
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterView,
      meta: { hideNavbar: true },
    },
  ],
})

router.beforeEach(async (to) => {
  if (!userStore.isInitialized) {
    await userStore.fetchUser()
  }

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    return { name: 'Login' }
  }

  // if (to.name === 'Login' && userStore.isLoggedIn) {
  //   return { name: 'Home' }
  // }

  return true
})

export default router
