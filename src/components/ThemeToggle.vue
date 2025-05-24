<template>
  <div class="theme-toggle">
    <i class="pi pi-sun" />
    <InputSwitch v-model="isDarkMode" class="p-mx-2" />
    <i class="pi pi-moon" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUiStore } from '@/stores/ui'
import InputSwitch from 'primevue/inputswitch'

const uiStore = useUiStore()

const isDarkMode = computed({
  get: () => uiStore.darkMode,
  set: () => uiStore.toggleTheme(),
})
</script>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
</style>
