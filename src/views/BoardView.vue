<script setup>
import { ref, provide } from 'vue'
import List from '@/components/List.vue'
import draggable from 'vuedraggable'
import InputLabel from '@/components/InputLabel.vue'

//Board title
const title = ref('My first board')
//Board ID
const id = ref(1)
//Temp lists data
const lists = ref([
  { id: 1, title: 'Meals', meals: ['Pizza', 'Tacos'] },
  { id: 2, title: 'Yucky Meals', meals: ['Broccoli', 'Soggy'] },
  { id: 3, title: 'Desserts', meals: ['Ice Cream', 'Cake'] },
  { id: 4, title: 'Drinks', meals: ['Soda', 'Water'] },
  { id: 5, title: 'Snacks', meals: ['Chips', 'Fruit'] },
])

//Function to update a list
const updateList = (listId) => {
  console.log('List saved')
}

//Function to update the board
const updateBoard = (boardId) => {
  console.log('Board saved')
}

const addList = () => {
  props.lists.value.push({ id: 999, title: 'New List', meals: [] })
  updateBoard(id)
}

//Function to delete a list
const deleteList = (id) => {
  lists.value = lists.value.filter((list) => list.id !== id)
  updateBoard(id)
}

//Provide the update function to child components
provide('updateList', updateList)
</script>

<template>
  <div class="bg-base-100 text-base-content p-6">
    <div class="flex flex-col gap-3">
      <InputLabel v-model="title" :id="id" :save="updateBoard" class="font-bold text-xl" />
      <div class="divider"></div>
      <div class="btn badge badge-dash badge-primary card-md py-4 w-full" @click="addList">
        Add list
      </div>
      <draggable
        v-model="lists"
        tag="div"
        handle=".handle"
        group="columns"
        :animation="300"
        item-key="id"
        class="flex flex-col gap-4 items-start justify-around"
      >
        <template #item="{ element: list }">
          <List
            v-model:title="list.title"
            v-model:cards="list.meals"
            :id="list.id"
            :deleteList="deleteList"
          />
        </template>
      </draggable>

      <div class="btn badge badge-dash badge-primary card-md py-4 w-full" @click="addList">
        Add list
      </div>
    </div>
  </div>
</template>
