<script setup>
import { ref } from 'vue'
import List from '@/components/List.vue'
import draggable from 'vuedraggable'
import InputLabel from '@/components/InputLabel.vue'
import { onMounted } from 'vue'
import { userStore } from '@/stores/userStore.js'

import { getUserBoards, createBoard, updateBoard, getBoard } from '@/services/boards.service.js'
import { getBoardLists, createList, deleteList } from '@/services/lists.service.js'

//Boards data
const boards = ref()
//Lists data
const lists = ref()
//Selected board
const selectedBoard = ref()
//Loading state
const isLoading = ref(true)

onMounted(async () => {
  await loadUserBoards()
  await loadLists()
  isLoading.value = false
})

//Function to load the user's boards
const loadUserBoards = async () => {
  const response = await getUserBoards(userStore.userId)
  if (response.success) {
    boards.value = response.data
    if (boards.value.length > 0 && selectedBoard.value == null) {
      selectedBoard.value = boards.value[0]
    }
  } else {
    //TODO: Show an error message in the UI
    console.error('Error fetching user boards:', response.message)
  }
}

//Function to load the lists of the selected board
const loadLists = async () => {
  if (selectedBoard.value != null) {
    const response = await getBoardLists(selectedBoard.value.id)
    if (response.success) {
      lists.value = response.data
    } else {
      //TODO: Show an error message in the UI
      console.error('Error fetching board lists:', response.message)
    }
  }
}

//Function to create a new board
const handleCreateBoard = async () => {
  const newBoard = {
    name: 'My new board',
    description: 'This is a brand new board',
    userId: userStore.userId,
  }
  const response = await createBoard(newBoard)
  if (response.success) {
    await loadUserBoards()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error creating board:', response.message)
  }
}

//Function to create a new list
const handleCreateList = async () => {
  const newList = {
    name: 'My new list',
    boardId: selectedBoard.value.id,
  }
  const response = await createList(newList)
  if (response.success) {
    await loadLists()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error creating list:', response.message)
  }
}

//Function to delete a list
const handleDeleteList = async (id) => {
  const response = await deleteList(id)
  if (response.success) {
    await loadLists()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error deleting list:', response.message)
  }
}

//Function to update the board
const handleUpdateBoard = async () => {
  const response = await updateBoard(selectedBoard.value.id, selectedBoard.value)
  if (response.success) {
    await loadBoard()
  } else {
    //TODO: Show an error message in the UI
    console.error('Error creating card:', response.message)
  }
}

//Function to load the board
const loadBoard = async () => {
  const response = await getBoard(selectedBoard.value.id)
  if (response.success) {
    selectedBoard.value = response.data
  } else {
    //TODO: Show an error message in the UI
    console.error('Error fetching list cards:', response.message)
  }
}
</script>

<template>
  <div class="bg-base-100 text-base-content p-6">
    <div class="drawer">
      <input id="my-drawer" type="checkbox" class="drawer-toggle" />
      <div class="drawer-content">
        <div class="flex w-full items-center justify-center" v-if="isLoading">
          <span class="loading loading-ring loading-lg text-primary"></span>
        </div>
        <div v-else-if="boards?.length <= 0">No boards</div>
        <div v-else class="flex flex-col gap-3">
          <InputLabel
            v-model="selectedBoard.name"
            :id="selectedBoard.id"
            :save="handleUpdateBoard"
            class="font-bold text-xl"
          />
          <div class="divider"></div>
          <div
            class="btn badge badge-dash badge-primary card-md py-4 w-full"
            @click="handleCreateList"
          >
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
              <List :list="list" :handleDeleteList="handleDeleteList" />
            </template>
          </draggable>
        </div>
      </div>
      <div class="drawer-side">
        <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
        <ul class="menu bg-base-200 min-h-full w-80 p-4">
          <!-- Sidebar content here -->
          <div v-for="(board, index) in boards" :key="index" class="">
            <li>
              <a>{{ board.name }}</a>
            </li>
          </div>
          <li>
            <div
              class="btn badge badge-dash badge-primary card-md py-4 w-full"
              @click="handleCreateBoard()"
            >
              Create a new board
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
