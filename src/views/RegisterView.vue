<script setup>
import { register } from '@/services/auth.service.js'
import { ref } from 'vue'
import router from '@/router'

const errorMessage = ref('')
const errorMessageUsername = ref('')
const errorMessagePassword = ref('')

//Form data
const form = ref({
  username: '',
  password: '',
  passwordConfirm: '',
})

//Validation function for the form
const validateInfo = () => {
  errorMessageUsername.value = ''
  errorMessagePassword.value = ''

  if (form.value.username.trim().length < 1) {
    errorMessageUsername.value = 'Please enter a username.'
  }

  if (form.value.password.length < 6) {
    errorMessagePassword.value = 'Password must be at least 6 characters long.'
  } else if (
    form.value.password.trim() !== '' &&
    form.value.password !== form.value.passwordConfirm
  ) {
    errorMessagePassword.value = 'Passwords do not match.'
  }
}

//Function to handle the registration process
const handleRegister = async () => {
  validateInfo()
  if (errorMessageUsername.value === '' && errorMessagePassword.value === '') {
    const response = await register(form.value.username, form.value.password)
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
      <span v-if="errorMessage != ''" class="label label-text-alt text-error font-semibold">
        {{ errorMessage }}
      </span>

      <input type="text" class="input" placeholder="Username" v-model="form.username" />
      <span v-if="errorMessageUsername != ''" class="label label-text-alt text-error font-semibold">
        {{ errorMessageUsername }}
      </span>

      <input type="password" class="input" placeholder="Password" v-model="form.password" />

      <input
        type="password"
        class="input"
        placeholder="Confirm Password"
        v-model="form.passwordConfirm"
      />
      <span v-if="errorMessagePassword != ''" class="label label-text-alt text-error font-semibold">
        {{ errorMessagePassword }}
      </span>

      <button class="btn btn-success mt-4" @click="handleRegister">Register</button>
      <p>
        Already have an account?
        <RouterLink :to="{ name: 'Login' }" class="link">Log in</RouterLink>
      </p>
    </fieldset>
  </div>
</template>
