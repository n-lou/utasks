<script setup>
import { authService } from '@/services/auth.service.js'
import { ref } from 'vue'

const username = ref('')

const signUp = async () => {
  try {
    const response = await authService.register(username.value)
    console.log('Registration successful:', response)
  } catch (error) {
    console.log('Error during registration:', error)
  }
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/uTasks.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <h1 class="text-3xl font-bold">Welcome to uTasks</h1>
    <p class="text-lg text-gray-600">Please create an account to continue</p>
    <form @submit.prevent="signUp">
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend class="fieldset-legend">Register</legend>

        <label class="label">Username</label>
        <input type="text" class="input" placeholder="Username" v-model="username" />

        <button class="btn btn-success mt-4">Register</button>
      </fieldset>
    </form>
  </div>
</template>
