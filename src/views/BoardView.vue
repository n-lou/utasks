<script setup>
import { ref } from 'vue'
import ListCard from '@/components/ListCard.vue'
import draggable from 'vuedraggable'

const lists = ref([
  { id: 1, title: 'Meals', meals: ['Pizza', 'Tacos'] },
  { id: 2, title: 'Yucky Meals', meals: ['Broccoli', 'Soggy Cereal'] },
  { id: 3, title: 'Desserts', meals: ['Ice Cream', 'Cake'] },
  { id: 4, title: 'Drinks', meals: ['Soda', 'Water'] },
  { id: 5, title: 'Snacks', meals: ['Chips', 'Fruit'] },
])
</script>

<template>
  <div class="bg-base-100 text-base-content">
    <draggable
      v-model="lists"
      tag="div"
      group="columns"
      :animation="300"
      item-key="id"
      class="flex flex-wrap gap-8 p-4"
    >
      <template #item="{ element: list }">
        <ListCard :items="list.meals" :title="list.title" />
      </template>
    </draggable>
  </div>
</template>
