import { reactive } from 'vue'

export const toast = reactive({
  message: '',
  type: 'success', // 'success', 'error' or 'warning'
  isVisible: false,
  timer: null,

  show(msg, type = 'success') {
    if (this.timer) {
      clearTimeout(this.timer)
    }

    this.message = msg
    this.type = type
    this.isVisible = true

    // Auto-hide after 3 seconds
    this.timer = setTimeout(() => {
      this.isVisible = false
      this.timer = null
    }, 3000)
  },
})
