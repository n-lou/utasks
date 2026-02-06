<script setup>
import { ref, inject } from 'vue'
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
  //TODO: Change to filter once we have IDs
  cards.value.splice(index, 1)
  //Call the save function
  updateList(props.id)
}
</script>

<template>
  <div class="card card-md bg-base-100 card-border border-base-300 w-80 min-h-fit">
    <div class="card-body">
      <InputLabel v-model="title" :id="id" :save="updateList" />
      <draggable v-model="cards" tag="ul" group="cards" :animation="300" item-key="id">
        <template #item="{ element: card, index }">
          <Card :content="card" :index="index" :deleteCard="deleteCard" />
        </template>
      </draggable>
    </div>
  </div>
</template>
