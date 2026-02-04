<script setup>
import { ref } from 'vue'
import draggable from 'vuedraggable'

const props = defineProps(['items', 'title'])
const cards = ref(props.items)
</script>

<template>
  <div class="card card-md bg-base-100 card-border border-base-300 min-w-50">
    <div class="card-body">
      <h1 class="card-title text-semibold">{{ title }}</h1>
      <draggable v-model="cards" tag="ul" group="cards" :animation="300">
        <template #item="{ element: card }">
          <li class="card card-md max-w-fit m-2 p-2 text-primary-content bg-primary">
            {{ card }}
          </li>
        </template>
      </draggable>
    </div>
  </div>
</template>
