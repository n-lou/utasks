<script setup>
import { ref } from 'vue'
import { GripHorizontal, Trash, ArrowUpNarrowWide, ArrowDownNarrowWide } from 'lucide-vue-next'
import draggable from 'vuedraggable'
import Card from '@/components/Card.vue'
import InputLabel from '@/components/InputLabel.vue'
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal.vue'

import { getListCards, createCard, deleteCard, updateCard } from '@/services/cards.service.js'
import { getList, updateList } from '@/services/lists.service.js'
import { onMounted } from 'vue'
import { toast } from '@/stores/toastStore'

//Component options
const props = defineProps({
  handleDeleteList: { type: Function, required: true },
})
//Model for the list
const list = defineModel('list')
//Cards data
const cards = ref()
//Sorting state
const sortState = ref({
  field: '',
  order: 'asc',
})
//Modal state
const isModalOpen = ref(false)

onMounted(async () => {
  await loadCards()
})

//Function to load the cards of the list
const loadCards = async () => {
  const response = await getListCards(list.value.id)
  if (response.success) {
    cards.value = response.data
    cards.value.sort((a, b) => a.position - b.position)
  } else {
    toast.show('An error occured. Please try again.', 'error')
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
    position: cards.value.length,
  }

  const response = await createCard(newCard)
  if (response.success) {
    toast.show('Card created successfully', 'success')
    await loadCards()
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to delete a card
const handleDeleteCard = async (id) => {
  const response = await deleteCard(id)
  if (response.success) {
    toast.show('Card deleted successfully', 'success')
    await loadCards()
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to confirm the delete action
const confirmDelete = () => {
  props.handleDeleteList(list.value.id)
  isModalOpen.value = false
}

//Function to update the list
const handleUpdateList = async () => {
  const response = await updateList(list.value.id, list.value)
  if (response.success) {
    await updateCardPositions()
    toast.show('Changes saved', 'success')
    await loadList()
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

//Function to load the list
const loadList = async () => {
  const response = await getList(list.value.id)
  if (response.success) {
    list.value = response.data
  } else {
    toast.show('An error occured. Please try again.', 'error')
  }
}

const toggleSort = (field) => {
  if (sortState.value.field === field) {
    if (sortState.value.order === 'asc') {
      sortState.value.order = 'desc'
      cards.value.sort((a, b) => {
        if (field === 'priority') {
          return b.priority - a.priority
        } else if (field === 'date') {
          return new Date(b.dueDate) - new Date(a.dueDate)
        }
      })
    } else if (sortState.value.order === 'desc') {
      sortState.value.field = ''
      sortState.value.order = 'asc'
      loadCards()
    }
  } else {
    sortState.value.field = field
    sortState.value.order = 'asc'
    cards.value.sort((a, b) => {
      if (field === 'priority') {
        return a.priority - b.priority
      } else if (field === 'date') {
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
    })
  }
}

//Function to update the position of the cards after drag and drop
const updateCardPositions = async () => {
  for (let i = 0; i < cards.value.length; i++) {
    cards.value[i].position = i
    cards.value[i].listId = list.value.id
    const response = await updateCard(cards.value[i].id, cards.value[i])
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
  <div class="card card-md bg-base-100 card-border border-base-300 w-full">
    <ConfirmDeleteModal
      :isOpen="isModalOpen"
      :name="`'${list.name}' and all cards associated with it`"
      @close="isModalOpen = false"
      @confirm="confirmDelete"
    />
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
            <th class="w-30">
              <div>
                <span>Priority</span>
                <div
                  class="btn btn-link opacity-80"
                  @click="toggleSort('priority')"
                  :class="sortState.field === 'priority' ? 'text-primary' : 'text-primary-content'"
                >
                  <ArrowUpNarrowWide
                    v-if="sortState.order === 'asc' || sortState.field !== 'priority'"
                  />
                  <ArrowDownNarrowWide
                    v-if="sortState.order === 'desc' && sortState.field === 'priority'"
                  />
                </div>
              </div>
            </th>
            <th class="w-42">
              <div>
                <span>Date due</span>
                <div
                  class="btn btn-link opacity-80"
                  @click="toggleSort('date')"
                  :class="sortState.field === 'date' ? 'text-primary' : 'text-primary-content'"
                >
                  <ArrowUpNarrowWide
                    v-if="sortState.order === 'asc' || sortState.field !== 'date'"
                  />
                  <ArrowDownNarrowWide
                    v-if="sortState.order === 'desc' && sortState.field === 'date'"
                  />
                </div>
              </div>
            </th>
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
          @change="handleUpdateList"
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
        <div class="btn btn-ghost" @click="openDeleteModal">
          <Trash class="text-error" />
        </div>
      </div>
    </div>
  </div>
</template>
