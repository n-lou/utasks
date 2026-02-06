<script setup>
import { GripHorizontal, CircleX } from 'lucide-vue-next'

//Props definition
const props = defineProps({
  index: { type: Number, required: true },
  save: { type: Function, required: true },
  deleteCard: { type: Function, required: true },
})

//Model for the title
const content = defineModel('content')
</script>

<template>
  <tr>
    <td>
      <GripHorizontal :size="16" class="handle" />
    </td>
    <td>
      <div class="badge badge-primary py-4 flex flex-row gap-x-4">
        <span class="cursor-default">{{ content }}</span>
      </div>
    </td>
    <td></td>
    <td></td>
    <td>
      <button
        class="text-error p-0.5 rounded-full hover:bg-primary-content/10"
        @click="deleteCard(index)"
      >
        <CircleX :size="16" />
      </button>
    </td>
  </tr>
</template>
