<script setup>
import { ref, provide } from 'vue'
import ListCard from '@/components/ListCard.vue'
import draggable from 'vuedraggable'
import InputLabel from '@/components/InputLabel.vue'

const title = ref('My first board')
const id = ref(1)

const lists = ref([
  { id: 1, title: 'Meals', meals: ['Pizza', 'Tacos'] },
  { id: 2, title: 'Yucky Meals', meals: ['Broccoli', 'Soggy Cereal'] },
  { id: 3, title: 'Desserts', meals: ['Ice Cream', 'Cake'] },
  { id: 4, title: 'Drinks', meals: ['Soda', 'Water'] },
  { id: 5, title: 'Snacks', meals: ['Chips', 'Fruit'] },
])

const updateList = (listId) => {
  console.log('List saved')
}

const updateBoard = (boardId) => {
  console.log('Board saved')
}

provide('update', updateList)
</script>

<template>
  <div class="bg-base-100 text-base-content p-6">
    <div class="flex flex-col gap-3">
      <InputLabel v-model="title" :id="id" :save="updateBoard" class="font-bold" />
      <div class="divider"></div>
      <draggable
        v-model="lists"
        tag="div"
        group="columns"
        :animation="300"
        item-key="id"
        class="flex flex-wrap gap-8 items-start justify-between"
      >
        <template #item="{ element: list }">
          <ListCard :items="list.meals" v-model="list.title" :id="list.id" />
        </template>
      </draggable>
    </div>
  </div>
</template>
