<script setup>
import { useRoute, RouterLink } from 'vue-router'
import { userStore } from '@/stores/userStore.js'
import Cookies from 'js-cookie'

const route = useRoute()

const handleLogout = () => {
  userStore.clearUser()
  Cookies.remove('id')
}
</script>

<template>
  <div v-if="!route.meta.hideNavbar" class="navbar bg-base-100 shadow-sm">
    <div class="navbar-start">
      <a class="">
        <img src="@/assets/uTasks.svg" alt="Logo" class="w-10 h-10 object-contain" />
      </a>
    </div>
    <div class="navbar-center"></div>
    <div class="navbar-end">
      <div class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
          <div class="w-10 rounded-full">
            <img
              alt="Tailwind CSS Navbar component"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            />
          </div>
        </div>
        <ul
          tabindex="-1"
          class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
        >
          <li>
            <a class="justify-between">
              Profile
              <span class="badge">New</span>
            </a>
          </li>
          <li><a>Settings</a></li>
          <li @click="handleLogout()"><RouterLink :to="{ name: 'Login' }">Logout</RouterLink></li>
        </ul>
      </div>
    </div>
  </div>
</template>
