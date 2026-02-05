<script setup>
import { ref, nextTick } from 'vue'

//Component options
defineOptions({
  inheritAttrs: false,
})

//Props definition
const props = defineProps({
  id: { type: [String, Number], required: true },
  onSave: { type: Function, required: true },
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
    props.save(props.id)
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
      class="input input-ghost text-xl focus:bg-base-200 p-0 px-2"
      :class="[$attrs.class || 'font-semibold']"
    />
    <div
      v-else
      @click="startEditing"
      class="text-xl px-2 py-1 hover:input truncate"
      :class="[$attrs.class || 'font-semibold']"
    >
      {{ title }}
    </div>
  </div>
</template>
