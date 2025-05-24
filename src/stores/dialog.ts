import { defineStore } from 'pinia'

interface DialogContent {
  title: string
  seller: string
  date: string
  time: string
  amount: number
  totalSales: number
}

export const useDialogStore = defineStore('dialog', {
  state: () => ({
    isOpen: false,
    content: null as DialogContent | null,
  }),

  actions: {
    open(content: DialogContent) {
      this.content = content
      this.isOpen = true
    },

    close() {
      this.isOpen = false
      // We reset the content after a short delay to prevent it from disappearing before the closing animation is complete.
      setTimeout(() => {
        this.content = null
      }, 300)
    },
  },
})
