<script setup>
import { ref } from 'vue'
import List from '@/components/List.vue'
import draggable from 'vuedraggable'
import InputLabel from '@/components/InputLabel.vue'
import { onMounted } from 'vue'
import { userStore } from '@/stores/userStore.js'
import { Trash, Menu } from 'lucide-vue-next'
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal.vue'
import { toast } from '@/stores/toastStore.js'
import ChatBox from '@/components/ChatBox.vue'

import {
  getUserBoards,
  createBoard,
  updateBoard,
  getBoard,
  deleteBoard,
} from '@/services/boards.service.js'
import { getBoardLists, createList, deleteList, updateList } from '@/services/lists.service.js'

//Boards data
const boards = ref()
//Lists data
const lists = ref()
//Selected board
const selectedBoard = ref()
//Modal state
const isModalOpen = ref(false)
//Loading state
const isLoading = ref(true)
//Initialization state
let isInitiated = false

onMounted(async () => {
  await loadUserBoards()
  isInitiated = true
  isLoading.value = false
})

//Function to load the user's boards
const loadUserBoards = async () => {
  const response = await getUserBoards(userStore.userId)
  if (response.success) {
    boards.value = response.data
    if (boards.value.length > 0) {
      if (!isInitiated) handleBoardSelection(boards.value[0])
    }
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to load the lists of the selected board
const loadLists = async () => {
  if (selectedBoard.value != null) {
    const response = await getBoardLists(selectedBoard.value.id)
    if (response.success) {
      lists.value = response.data
      lists.value.sort((a, b) => a.position - b.position)
    } else {
      toast.show('An error occured. Please try again.', 'error')
    }
  }
}

//Function to create a new board
const handleCreateBoard = async () => {
  const newBoard = {
    name: 'My new board',
    description: 'This is my new board description',
    userId: userStore.userId,
  }
  const response = await createBoard(newBoard)
  if (response.success) {
    toast.show('Board created successfully', 'success')
    await loadUserBoards()
    handleBoardSelection(response.data)
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to create a new list
const handleCreateList = async () => {
  const newList = {
    name: 'My new list',
    boardId: selectedBoard.value.id,
    position: lists.value.length,
  }
  const response = await createList(newList)
  if (response.success) {
    toast.show('List created successfully', 'success')
    await loadLists()
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to delete a list
const handleDeleteList = async (id) => {
  const response = await deleteList(id)
  if (response.success) {
    toast.show('List deleted successfully', 'success')
    await loadLists()
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to update the board
const handleUpdateBoard = async () => {
  const response = await updateBoard(selectedBoard.value.id, selectedBoard.value)
  if (response.success) {
    await updateListPositions()
    toast.show('Changes saved', 'success')
    await loadBoard()
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to load the board
const loadBoard = async () => {
  const response = await getBoard(selectedBoard.value.id)
  if (response.success) {
    handleBoardSelection(response.data)
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to handle board selection
const handleBoardSelection = async (board) => {
  selectedBoard.value = board
  isLoading.value = true
  await loadLists()
  isLoading.value = false
}

//Function to delete a board
const handleDeleteBoard = async () => {
  const response = await deleteBoard(selectedBoard.value.id)
  isModalOpen.value = false
  if (response.success) {
    toast.show('Board deleted successfully', 'success')
    const deletedBoardIndex = boards.value.findIndex((board) => board.id === selectedBoard.value.id)
    await loadUserBoards()
    if (deletedBoardIndex === 0 && boards.value.length > 0) {
      handleBoardSelection(boards.value[0])
    } else if (deletedBoardIndex > 0) {
      handleBoardSelection(boards.value[deletedBoardIndex - 1])
    } else {
      selectedBoard.value = null
    }
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to update the position of the cards after drag and drop
const updateListPositions = async () => {
  for (let i = 0; i < lists.value.length; i++) {
    lists.value[i].position = i
    const response = await updateList(lists.value[i].id, lists.value[i])
    if (response.success) {
      toast.show('Changes saved', 'success')
    } else {
      toast.show('An error occured. Please try again.', 'error')
    }
  }
}

//Function to open the delete confirmation modal
const openDeleteModal = () => {
  isModalOpen.value = true
}
</script>

<template>
  <div class="bg-base-100 text-base-content p-6 mb-10">
    <div class="drawer">
      <input id="my-drawer" type="checkbox" class="drawer-toggle" />
      <div class="drawer-content">
        <div v-if="isLoading" class="flex w-full items-center justify-center">
          <span class="loading loading-ring loading-lg text-primary"></span>
        </div>
        <p v-else-if="boards?.length <= 0" class="text-center">
          You currently have no boards. Click on the
          <span class="inline-flex"><Menu /> </span> button to create your first board!
        </p>
        <div v-else-if="!selectedBoard">No selected board</div>
        <div v-else class="flex flex-col gap-3">
          <ConfirmDeleteModal
            :isOpen="isModalOpen"
            :name="`'${selectedBoard.name}' and all lists and cards associated with it`"
            @close="isModalOpen = false"
            @confirm="handleDeleteBoard"
          />
          <div class="flex flex-row justify-between">
            <InputLabel
              v-model="selectedBoard.name"
              :id="selectedBoard.id"
              :save="handleUpdateBoard"
              class="font-bold text-xl"
            />
            <div class="btn btn-ghost" @click="openDeleteModal">
              <Trash class="text-error" />
            </div>
          </div>

          <InputLabel
            v-model="selectedBoard.description"
            :id="selectedBoard.id"
            :save="handleUpdateBoard"
            class=""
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
            @end="handleUpdateBoard"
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
          <div v-for="(board, index) in boards" :key="board.id" class="pb-2">
            <li>
              <div
                @click="handleBoardSelection(board)"
                :class="{
                  'bg-primary text-primary-content': selectedBoard?.id === board.id,
                  'hover:bg-base-200': selectedBoard?.id !== board.id,
                }"
              >
                {{ board.name }}
              </div>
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

      <ChatBox />
    </div>
  </div>
</template>
