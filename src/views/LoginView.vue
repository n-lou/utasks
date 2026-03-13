<script setup>
import { register } from '@/services/auth.service.js'
import { ref } from 'vue'
import router from '../router'

const errorMessage = ref('')

//Form data
const form = ref({
  username: '',
  password: '',
})

//Validation function for the form
const validateInfo = () => {
  form.value.username.trim() === ''
    ? (errorMessage.value = 'Please enter a username.')
    : (errorMessage.value = '')
}

//Function to handle the login process
const handleLogin = async () => {
  validateInfo()
  if (errorMessage.value === '') {
    const response = await register(form.value.username)
    if (response.success) {
      //Redirect to the home page
      router.push('/')
    } else {
      //Set the error message to display it in the UI
      errorMessage.value = response.message
    }
  }
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/uTasks.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <p class="text-lg text-gray-600">Please log in to continue</p>
    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
      <legend class="fieldset-legend">Login</legend>

      <label class="label">Username</label>
      <input type="text" class="input" placeholder="Username" v-model="form.username" />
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
</template>
