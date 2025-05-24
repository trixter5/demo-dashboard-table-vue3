<template>
  <div id="app">
    <app-header />
    <main class="content">
      <router-view />
    </main>
    <global-dialog />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import AppHeader from './components/AppHeader.vue'
import GlobalDialog from './components/GlobalDialog.vue'

const uiStore = useUiStore()

onMounted(() => {
  uiStore.applyTheme()
})
</script>

<style>
#app {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.content {
  padding: 2rem;
}

a.router-link-active {
  font-weight: bold;
  color: var(--primary-color);
}
</style>
