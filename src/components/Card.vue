<script setup>
import { CircleX } from 'lucide-vue-next'

const props = defineProps(['content'])
</script>

<template>
  <div class="card card-md max-w-fit m-2 p-2 text-primary-content bg-primary flex flex-row gap-x-4">
    <span class="cursor-default">{{ content }}</span>
    <button
      class="hover:text-error transition-colors p-0.5 rounded-full hover:bg-primary-content/10 text-base-100"
    >
      <CircleX :size="16" />
    </button>
  </div>
</template>
