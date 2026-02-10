<script setup>
import { GripHorizontal, CircleX } from 'lucide-vue-next'
import { ref } from 'vue'

//Props definition
const props = defineProps({
  deleteCard: { type: Function, required: true },
})

//Model for the title
const content = defineModel('content')
//Model for the date due
const test = ref('2026-05-20')
//Function to confirm the delete action
const confirmDelete = () => {
  //TODO: Change to a modal once we have one
  if (confirm('Are you sure you want to delete "' + content.value + '"?')) {
    props.deleteCard(props.index)
  }
}
const saveCard = () => {
  //TODO: Call the save function once we have one
  console.log('Card saved')
}
</script>

<template>
  <tr>
    <td class="w-px">
      <GripHorizontal :size="16" class="handle cursor-grab" />
    </td>
    <td class="w-px">
      <input type="checkbox" class="checkbox checkbox-primary" @change="saveCard" />
    </td>
    <td class="w-1/8 break-words hover:bg-base-300 transition-colors" contenteditable="true">
      {{ content }}
    </td>
    <td class="text-sm break-words hover:bg-base-300 transition-colors" contenteditable="true">
      Write comprehensive documentation for the project
    </td>
    <td class="w-px">
      <select class="select select-sm appearance-none" @change="saveCard">
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
      </select>
    </td>
    <td class="w-px">
      <input type="date" class="input" v-model="test" @change="saveCard" @keydown.prevent />
    </td>
    <td class="w-px">
      <button
        class="text-error p-0.5 rounded-full hover:bg-primary-content/10"
        @click="confirmDelete()"
      >
        <CircleX :size="16" />
      </button>
    </td>
  </tr>
</template>
