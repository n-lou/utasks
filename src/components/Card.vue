<script setup>
import { GripHorizontal, CircleX } from 'lucide-vue-next'

//Props definition
const props = defineProps({
  deleteCard: { type: Function, required: true },
})

//Model for the title
const content = defineModel('content')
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
    <td>
      <GripHorizontal :size="16" class="handle" />
    </td>
    <td>
      <input type="checkbox" class="checkbox checkbox-primary" />
    </td>
    <td>
      {{ content }}
    </td>
    <td class="text-xs">Write comprehensive documentation for the project</td>
    <td>
      <select class="select select-sm w-fit appearance-none" @change="saveCard">
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
      </select>
    </td>
    <td>1/1/1</td>
    <td>
      <button
        class="text-error p-0.5 rounded-full hover:bg-primary-content/10"
        @click="confirmDelete()"
      >
        <CircleX :size="16" />
      </button>
    </td>
  </tr>
</template>
