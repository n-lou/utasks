<script setup>
import { useRoute, RouterLink } from 'vue-router'
import { userStore } from '@/stores/userStore.js'
import Cookies from 'js-cookie'
import { Menu } from 'lucide-vue-next'
import { logout } from '@/services/auth.service.js'

const route = useRoute()

const handleLogout = async () => {
  await logout()
  userStore.clearUser()
  Cookies.remove('token')
}
</script>

<template>
  <div v-if="!route.meta.hideNavbar" class="navbar bg-base-100 shadow-sm">
    <div class="navbar-start">
      <label for="my-drawer" class="btn drawer-button"><Menu /></label>
      <img src="@/assets/uTasks.svg" alt="Logo" class="w-10 h-10 object-contain ml-2" />
    </div>
    <div class="navbar-center"></div>
    <div class="navbar-end">
      <div class="btn" @click="handleLogout()">
        <RouterLink :to="{ name: 'Login' }">Log out</RouterLink>
      </div>
    </div>
  </div>
</template>
