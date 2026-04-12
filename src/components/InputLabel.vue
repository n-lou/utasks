<script setup>
import { ref, nextTick } from 'vue'
import { Edit2 } from 'lucide-vue-next'

//Component options
defineOptions({
  inheritAttrs: false,
})

//Props definition
const props = defineProps({
  id: { type: [String, Number], required: true },
  save: { type: Function, required: true },
})
//Model for the title
const title = defineModel()
//Original title to compare changes
const originalTitle = title.value
//Editing state
const isEditing = ref(false)
//Ref to the input element
const inputRef = ref(null)

//Function to start editing
const startEditing = async () => {
  //Change editing state
  isEditing.value = true
  //Wait for DOM update
  await nextTick()
  //Focus the input
  inputRef.value?.focus()
}

//Function to stop editing
const stopEditing = () => {
  //Change editing state
  isEditing.value = false
  //Validate title
  if (title.value.trim() === '') {
    title.value = originalTitle
  }
  //Call the save function
  else if (title.value.trim() !== originalTitle.trim()) {
    props.save()
  }
}
</script>

<template>
  <div class="flex items-center min-h-12">
    <input
      v-if="isEditing"
      ref="inputRef"
      v-model="title"
      @blur="stopEditing"
      @keyup.enter="stopEditing"
      class="input input-ghost focus:bg-base-200"
      :class="[$attrs.class]"
    />
    <div v-else class="flex row">
      <div class="px-2 py-1 truncate" :class="[$attrs.class]">{{ title }}</div>
      <button class="p-0.5 rounded-full hover:bg-primary-content/10" @click="startEditing">
        <Edit2 :size="16" />
      </button>
    </div>
  </div>
</template>
