<script setup>
import { ref, inject } from 'vue'
import { GripHorizontal, Trash } from 'lucide-vue-next'
import draggable from 'vuedraggable'
import Card from '@/components/Card.vue'
import InputLabel from '@/components/InputLabel.vue'

//Component options
const props = defineProps({
  id: { type: [String, Number], required: true },
  deleteList: { type: Function, required: true },
})
//Model for the title
const title = defineModel('title')
//Model for the cards
const cards = defineModel('cards')
//Inject of the update function
const updateList = inject('updateList')
//Function to delete a card
const deleteCard = (index) => {
  //TODO: Change to filter once we have IDs
  cards.value.splice(index, 1)
  //Call the save function
  updateList(props.id)
}
//Function to add a card
const addCard = () => {
  cards.value.push('New Card')
  updateList(props.id)
}

//Function to confirm the delete action
const confirmDelete = () => {
  //TODO: Change to a modal once we have one
  if (confirm('Are you sure you want to delete "' + title.value + '"?')) {
    props.deleteList(props.id)
  }
}
</script>

<template>
  <div class="card card-md bg-base-100 card-border border-base-300 w-full">
    <div class="card-body">
      <div class="flex justify-between">
        <InputLabel v-model="title" :id="id" :save="updateList" class="text-lg font-semibold" />
        <GripHorizontal class="handle cursor-grab" />
      </div>

      <div class="md:hidden">Mobile UI</div>

      <table class="hidden md:table md:table-fixed md:table-zebra">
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
        >
          <template #item="{ element: card }">
            <Card :content="card" :deleteCard="deleteCard" />
          </template>
        </draggable>
      </table>
      <div class="flex justify-between">
        <div class="btn badge badge-dash badge-primary card-md py-4" @click="addCard">Add task</div>
        <div class="btn btn-ghost" @click="confirmDelete">
          <Trash class="text-error" />
        </div>
      </div>
    </div>
  </div>
</template>
