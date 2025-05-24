<template>
  <Dialog
    v-model:visible="isOpen"
    modal
    header="Sale Details"
    :style="{ width: '25rem' }"
    @after-hide="handleClose"
  >
    <div v-if="content">
      <p><strong>Seller:</strong> {{ content.seller }}</p>
      <p><strong>Date:</strong> {{ content.date }}</p>
      <p><strong>Time:</strong> {{ content.time }}</p>
      <p><strong>Sale Amount:</strong> {{ content.amount }}k ₽</p>
      <hr />
      <p>
        <strong>Seller's Total for Period:</strong> {{ content.totalSales }}k ₽
      </p>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDialogStore } from '@/stores/dialog'
import Dialog from 'primevue/dialog'

const dialogStore = useDialogStore()

// A computed property with a setter to sync the dialog's visibility with the store
const isOpen = computed({
  get: () => dialogStore.isOpen,
  set: (value) => {
    if (!value) {
      dialogStore.close()
    }
  },
})

const content = computed(() => dialogStore.content)

const handleClose = () => {
  dialogStore.close()
}
</script>
