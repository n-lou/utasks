<script setup>
import { ref, inject } from 'vue'
import draggable from 'vuedraggable'
import Card from '@/components/Card.vue'
import InputLabel from '@/components/InputLabel.vue'

const props = defineProps(['items', 'id'])

const title = defineModel()
const cards = ref(props.items)
//Inject of the update function
const save = inject('update')
</script>

<template>
  <div class="card card-md bg-base-100 card-border border-base-300 w-80 min-h-fit">
    <div class="card-body">
      <InputLabel v-model="title" :id="id" :save="save" />
      <draggable v-model="cards" tag="ul" group="cards" :animation="300" item-key="id">
        <template #item="{ element: card }">
          <Card :content="card" />
        </template>
      </draggable>
    </div>
  </div>
</template>
