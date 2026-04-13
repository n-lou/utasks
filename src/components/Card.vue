<script setup>
import { GripHorizontal, CircleX } from 'lucide-vue-next'
import { ref } from 'vue'
import { getCard, updateCard } from '@/services/cards.service.js'

import ConfirmDeleteModal from '@/components/ConfirmDeleteModal.vue'

//Props definition
const props = defineProps({
  deleteCard: { type: Function, required: true },
})
//Model for the card
const card = defineModel('card')
//Format the date for the input
const dueDate = ref(props.card.dueDate.split('T')[0])
//Modal state
const isModalOpen = ref(false)

//Function to load the card data
const loadCard = async () => {
  const response = await getCard(card.value.id)
  if (response.success) {
    card.value = response.data
  } else {
    //TODO: Show an error message in the UI
    console.error('Error fetching list cards:', response.message)
  }
}

//Function to confirm the delete action
const confirmDelete = () => {
  props.deleteCard(props.card.id)
  isModalOpen.value = false
}

//Function to update the description
const handleUpdateTitle = async (event) => {
  if (card.value.title !== event.target.innerText && event.target.innerText.trim() !== '') {
    card.value.title = event.target.innerText
    await handleUpdateCard()
  }
}

//Function to update the description
const handleUpdateDescription = async (event) => {
  if (card.value.description !== event.target.innerText && event.target.innerText.trim() !== '') {
    card.value.description = event.target.innerText
    await handleUpdateCard()
  }
}

//Function to update the due date
const handleUpdateDueDate = async () => {
  const newDueDate = new Date(dueDate.value).toISOString()
  if (card.value.dueDate.split('T')[0] !== newDueDate) {
    card.value.dueDate = newDueDate
    await handleUpdateCard()
  }
}

//Function to update the card
const handleUpdateCard = async () => {
  const response = await updateCard(card.value.id, card.value)
  if (response.success) {
    await loadCard()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error creating card:', response.message)
  }
}

//Function to open the delete confirmation modal
const openDeleteModal = () => {
  isModalOpen.value = true
}
</script>

<template>
  <tr>
    <ConfirmDeleteModal
      :isOpen="isModalOpen"
      :name="`'${card.title}'`"
      @close="isModalOpen = false"
      @confirm="confirmDelete"
    />
    <td class="w-px">
      <GripHorizontal :size="16" class="handle cursor-grab" />
    </td>
    <td class="w-px">
      <input
        v-model="card.isCompleted"
        type="checkbox"
        class="checkbox checkbox-primary"
        @change="handleUpdateCard"
      />
    </td>
    <td
      class="w-1/8 break-words hover:bg-base-300 transition-colors"
      contenteditable="true"
      v-text="card.title"
      @blur="handleUpdateTitle"
    ></td>
    <td
      contenteditable="true"
      class="outline-none break-words hover:bg-base-300 transition-colors"
      v-text="card.description"
      @blur="handleUpdateDescription"
    ></td>
    <td class="w-px">
      <select
        v-model="card.priority"
        class="select select-sm appearance-none"
        @change="handleUpdateCard"
      >
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>
    </td>
    <td class="w-px">
      <input
        type="date"
        class="input"
        v-model="dueDate"
        @change="handleUpdateDueDate"
        @keydown.prevent
      />
    </td>
    <td class="w-px">
      <button
        class="text-error p-0.5 rounded-full hover:bg-primary-content/10"
        @click="openDeleteModal()"
      >
        <CircleX :size="16" />
      </button>
    </td>
  </tr>
</template>
