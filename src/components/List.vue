<script setup>
import { ref } from 'vue'
import { GripHorizontal, Trash } from 'lucide-vue-next'
import draggable from 'vuedraggable'
import Card from '@/components/Card.vue'
import InputLabel from '@/components/InputLabel.vue'

import { getListCards, createCard, deleteCard } from '@/services/cards.service.js'
import { getList, updateList } from '@/services/lists.service.js'
import { onMounted } from 'vue'

//Component options
const props = defineProps({
  handleDeleteList: { type: Function, required: true },
})
//Model for the list
const list = defineModel('list')
//Cards data
const cards = ref()

onMounted(async () => {
  await loadCards()
})

//Function to load the cards of the list
const loadCards = async () => {
  const response = await getListCards(list.value.id)
  if (response.success) {
    cards.value = response.data
  } else {
    //TODO: Show an error message in the UI
    console.error('Error fetching list cards:', response.message)
  }
}

//Function to add a card
const handleAddCard = async () => {
  //set a default date for the due date (7 days from now)
  const futureDate = new Date()
  futureDate.setDate(futureDate.getDate() + 7)
  const newCard = {
    title: 'New task',
    description: 'This is a new task',
    listId: list.value.id,
    dueDate: futureDate,
    priority: 1,
  }
  const response = await createCard(newCard)
  if (response.success) {
    await loadCards()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error creating card:', response.message)
  }
}

//Function to delete a card
const handleDeleteCard = async (id) => {
  const response = await deleteCard(id)
  if (response.success) {
    await loadCards()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error deleting list:', response.message)
  }
}

//Function to confirm the delete action
const confirmDelete = () => {
  //TODO: Change to a modal once we have one
  if (confirm('Are you sure you want to delete "' + list.value.name + '"?')) {
    props.handleDeleteList(list.value.id)
  }
}

//Function to update the list
const handleUpdateList = async () => {
  const response = await updateList(list.value.id, list.value)
  if (response.success) {
    await loadList()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error creating card:', response.message)
  }
}

//Function to load the list
const loadList = async () => {
  const response = await getList(list.value.id)
  if (response.success) {
    list.value = response.data
  } else {
    //TODO: Show an error message in the UI
    console.error('Error fetching list cards:', response.message)
  }
}
</script>

<template>
  <div class="card card-md bg-base-100 card-border border-base-300 w-full">
    <div class="card-body">
      <div class="flex justify-between">
        <InputLabel
          v-model="list.name"
          :id="list.id"
          :save="handleUpdateList"
          class="text-lg font-semibold"
        />
        <GripHorizontal class="handle cursor-grab" />
      </div>

      <div class="md:hidden">Mobile UI</div>

      <table class="hidden md:table md:table-fixed md:table-zebra h-full">
        <thead>
          <tr>
            <th class="w-12"></th>
            <th class="w-12"></th>
            <th class="w-1/10">Task</th>
            <th>Description</th>
            <th class="w-24">Priority</th>
            <th class="w-42">Date due</th>
            <th class="w-12"></th>
          </tr>
        </thead>
        <draggable
          v-model="cards"
          tag="tbody"
          group="cards"
          handle=".handle"
          :animation="300"
          item-key="id"
          class=""
          @end="handleUpdateList"
        >
          <template #item="{ element: card }">
            <Card :card="card" :deleteCard="handleDeleteCard" />
          </template>
        </draggable>
      </table>
      <div class="flex justify-between">
        <div class="btn badge badge-dash badge-primary card-md py-4" @click="handleAddCard">
          Add task
        </div>
        <div class="btn btn-ghost" @click="confirmDelete">
          <Trash class="text-error" />
        </div>
      </div>
    </div>
  </div>
</template>
