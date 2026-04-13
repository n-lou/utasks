<script setup>
defineProps({
  isOpen: Boolean,
  name: String,
})

defineEmits(['close', 'confirm'])
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
  >
    <div class="p-6 rounded-xl shadow-2xl max-w-sm w-full mx-4 border bg-base-100 border-base-300">
      <h3 class="text-xl font-bold">Are you sure?</h3>
      <p class="mt-2">
        This action cannot be undone. This will permanently delete
        <span class="font-semibold">{{ name }}</span
        >.
      </p>

      <div class="flex flex-row justify-end gap-3 mt-6">
        <button @click="$emit('close')" class="btn">Cancel</button>
        <button @click="$emit('confirm')" class="btn btn-error">Delete</button>
      </div>
    </div>
  </div>
</template>
