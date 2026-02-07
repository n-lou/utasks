<script setup>
import { ref, inject } from 'vue'
import { Grip } from 'lucide-vue-next'
import draggable from 'vuedraggable'
import Card from '@/components/Card.vue'
import InputLabel from '@/components/InputLabel.vue'

//Component options
const props = defineProps({
  id: { type: [String, Number], required: true },
})
//Model for the title
const title = defineModel('title')
//Model for the cards
const cards = defineModel('cards')
//Inject of the update function
const updateList = inject('updateList')
//Function to delete a card
const deleteCard = (index) => {
  console.log('asd')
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
</script>

<template>
  <div class="card card-md bg-base-100 card-border border-base-300 w-full">
    <div class="card-body">
      <div class="flex justify-between">
        <InputLabel v-model="title" :id="id" :save="updateList" class="text-md font-semibold" />
        <Grip class="handle" />
      </div>

      <div>
        <table class="table">
          <thead>
            <tr>
              <th></th>
              <th></th>
              <th>Task</th>
              <th>Description</th>
              <th>Priority</th>
              <th>Date due</th>
              <th></th>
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
            <template #item="{ element: card, index }">
              <Card :content="card" :index="index" :save="updateList" :deleteCard="deleteCard" />
            </template>
          </draggable>
        </table>
        <div class="btn badge badge-dash badge-primary card-md py-4" @click="addCard">Add task</div>
      </div>
    </div>
  </div>
</template>
