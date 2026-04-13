<script setup>
import { MessageCircleMore } from 'lucide-vue-next'
import { ref } from 'vue'
import { io } from 'socket.io-client'
import { userStore } from '@/stores/userStore'
import { onMounted, onUnmounted } from 'vue'

//Chat state
const isChatOpen = ref(false)
let socket = null
//Message input state
const message = ref('')
//Messages list
const messages = ref([])

//Function to toggle the chat box
const toggleChatBox = () => {
  isChatOpen.value = !isChatOpen.value

  if (isChatOpen.value) {
    socket.emit('join', userStore.username)
  } else {
    socket.emit('leave', userStore.username)
  }
}

//Function to send a message
const sendMsg = () => {
  if (message.value.trim() !== '') {
    socket.emit('sendMsg', message.value)
    message.value = ''
  }
}

onMounted(() => {
  socket = io('http://localhost:3000', { withCredentials: true })
  if (socket) {
    socket.on('receiveMsg', (data) => {
      messages.value.push({
        user: data.username,
        text: data.message,
        time: new Date(data.timestamp).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        type: 'user',
      })
    })
    socket.on('join', (data) => {
      messages.value.push({
        user: data.username,
        text: `${data.username} has joined the chat.`,
        time: new Date(data.timestamp).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        type: 'system',
      })
    })
    socket.on('leave', (data) => {
      messages.value.push({
        user: data.username,
        text: `${data.username} has left the chat.`,
        time: new Date(data.timestamp).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        type: 'system',
      })
    })
  }
})

onUnmounted(() => {
  if (socket) {
    socket.disconnect()
  }
})

//Initialize Socket.IO client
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
          <div class="h-96 overflow-y-auto py-4 px-2 space-y-4">
            <p v-if="messages.length === 0" class="text-sm text-gray-500 text-center mt-10">
              No new messages yet.
            </p>

            <div v-for="(msg, index) in messages" :key="index">
              <div v-if="msg.type === 'system'" class="flex justify-center my-4">
                <span class="badge badge-ghost badge-sm opacity-60 italic p-3">
                  {{ msg.text }}
                </span>
              </div>
              <div
                v-else
                class="chat"
                :class="msg.user === userStore.username ? 'chat-end' : 'chat-start'"
              >
                <div class="chat-header opacity-50 text-xs mb-1">
                  {{ msg.user }}
                  <time class="text-xs ml-1">{{ msg.time }}</time>
                </div>

                <div
                  class="chat-bubble shadow-md"
                  :class="
                    msg.user === userStore.username
                      ? 'chat-bubble-primary'
                      : 'bg-base-300 text-base-content'
                  "
                >
                  {{ msg.text }}
                </div>
              </div>
            </div>
          </div>
          <div class="join w-full">
            <input
              class="input join-item input-md w-full"
              placeholder="Type here..."
              v-model="message"
              @keyup.enter="sendMsg"
            />
            <button class="btn btn-primary join-item btn-md" @click="sendMsg">Send</button>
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
