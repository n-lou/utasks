<script setup></script>

<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/uTasks.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <p class="text-lg text-gray-600">Please log in to continue</p>
    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
      <legend class="fieldset-legend">Login</legend>

      <label class="label">Username</label>
      <input type="text" class="input" placeholder="Username" />

      <label class="label">Password</label>
      <input type="password" class="input" placeholder="Password" />

      <button class="btn btn-neutral mt-4">Login</button>
      <p>
        New user? Click <RouterLink :to="{ name: 'SignUp' }" class="link">here</RouterLink> to sign
        up
      </p>
    </fieldset>
  </div>
</template>
