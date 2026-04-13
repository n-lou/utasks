<script setup>
import { MessageCircleMore } from 'lucide-vue-next'
import { ref } from 'vue'

//Chat state
const isChatOpen = ref(false)

//Function to toggle the chat box
const toggleChatBox = () => {
  isChatOpen.value = !isChatOpen.value
}

//Initialize Socket.IO client
const socket = io()
</script>

<template>
  <div class="fixed bottom-16 right-5 z-[60] flex flex-col items-end gap-4">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-10 opacity-0 scale-95"
      enter-to-class="translate-y-0 opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="isChatOpen" class="card w-100 bg-base-100 shadow-xl border border-base-300 mb-2">
        <div class="card-body p-4">
          <div class="flex justify-between items-center border-b pb-2">
            <h2 class="card-title text-sm">Global Chat</h2>
            <button @click="toggleChatBox" class="btn btn-ghost btn-xs">✕</button>
          </div>
          <div class="h-96 overflow-y-auto py-2">
            <p class="text-sm text-gray-500">No new messages.</p>
          </div>
          <div class="join w-full">
            <input
              class="input input-bordered join-item input-md w-full"
              placeholder="Type here..."
            />
            <button class="btn btn-primary join-item btn-md">Send</button>
          </div>
        </div>
      </div>
    </Transition>

    <div class="fixed bottom-6 right-6 z-[60]">
      <div class="fab">
        <button class="btn btn-lg btn-circle btn-primary" @click="toggleChatBox">
          <MessageCircleMore />
        </button>
      </div>
    </div>
  </div>
</template>
