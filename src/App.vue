<script setup>
import Navbar from '@/components/NavBar.vue'
import { onMounted } from 'vue'
import Cookies from 'js-cookie'
import { userStore } from '@/stores/userStore'
import router from '@/router'

onMounted(() => {
  // Check if the user is logged in by looking for a token in localStorage
  const id = Cookies.get('id')
  if (id) {
    userStore.setUser(id)
  } else {
    Cookies.remove('id')
    userStore.clearUser()
    router.push('/login')
  }
})
</script>

<template>
  <Navbar />
  <RouterView />
</template>
