<script setup>
import { toast } from '@/stores/toastStore.js'
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-10 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="toast.isVisible" class="toast toast-center toast-top z-[100]">
      <div
        class="alert shadow-lg text-white"
        :class="toast.type === 'success' ? 'alert-success' : 'alert-error'"
      >
        <div>
          <span>{{ toast.message }}</span>
        </div>
      </div>
    </div>
  </Transition>
</template>
