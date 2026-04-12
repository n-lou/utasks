<script setup>
import { login } from '@/services/auth.service.js'
import { ref } from 'vue'
import router from '@/router'
import { userStore } from '@/stores/userStore.js'
import Cookies from 'js-cookie'
import { logout } from '@/services/auth.service.js'

const errorMessage = ref('')

//Form data
const form = ref({
  username: '',
  password: '',
})

//Validation function for the form
const validateInfo = () => {
  errorMessage.value = ''

  if (form.value.username.trim().length < 1 || form.value.password.trim().length < 1) {
    errorMessage.value = 'Please enter a username and a password.'
  }
}

//Function to handle the login process
const handleLogin = async () => {
  validateInfo()
  if (errorMessage.value === '') {
    const response = await login(form.value.username, form.value.password)
    if (response.success) {
      //Redirect to the home page
      router.push('/')
    } else {
      //Set the error message to display it in the UI
      errorMessage.value = response.message
    }
  }
}

const handleLogout = async () => {
  await logout()
  userStore.clearUser()
  Cookies.remove('token')
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/uTasks.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <div v-if="userStore.isLoggedIn">
      <p class="text-md text-gray-600">You are currently logged in.</p>

      <RouterLink to="/" class="btn btn-primary w-full shadow-lg mt-2">
        Continue as {{ userStore.username }}
      </RouterLink>

      <div class="text-center mt-2">
        <span class="text-sm text-gray-600">Not you? </span>
        <button
          @click="handleLogout"
          class="text-sm font-bold text-primary hover:underline transition-all cursor-pointer"
        >
          Log out
        </button>
      </div>
    </div>
    <div v-else>
      <p class="text-lg text-gray-600 text-center">Please log in to continue</p>
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend class="fieldset-legend">Login</legend>

        <input type="text" class="input" placeholder="Username" v-model="form.username" />
        <input type="password" class="input" placeholder="Password" v-model="form.password" />
        <span v-if="errorMessage != ''" class="label label-text-alt text-error font-semibold">
          {{ errorMessage }}
        </span>

        <button class="btn btn-neutral mt-4" @click="handleLogin()">Login</button>
        <p>
          New user? Click <RouterLink :to="{ name: 'Register' }" class="link">here</RouterLink> to
          sign up
        </p>
      </fieldset>
    </div>
  </div>
</template>
