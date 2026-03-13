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

//Function to handle the registration process
const handleRegister = async () => {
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
    <h1 class="text-3xl font-bold">Welcome to uTasks</h1>
    <p class="text-lg text-gray-600">Please create an account to continue</p>

    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
      <legend class="fieldset-legend">Register</legend>

      <label class="label">Username</label>
      <input type="text" class="input" placeholder="Username" v-model="form.username" />
      <span v-if="errorMessage != ''" class="label label-text-alt text-error font-semibold">
        {{ errorMessage }}
      </span>

      <button class="btn btn-success mt-4" @click="handleRegister">Register</button>
      <p>
        Already have an account?
        <RouterLink :to="{ name: 'Login' }" class="link">Log in</RouterLink>
      </p>
    </fieldset>
  </div>
</template>
