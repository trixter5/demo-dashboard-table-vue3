<template>
  <header>
    <Toolbar>
      <template #start>
        <div class="nav-links">
          <router-link to="/dashboard">Dashboard</router-link>
          <router-link to="/table">Table</router-link>
        </div>
      </template>
      <template #end>
        <div class="header-controls">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </template>
    </Toolbar>
  </header>
</template>

<script setup lang="ts">
import Toolbar from 'primevue/toolbar'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ThemeToggle from './ThemeToggle.vue'
</script>

<style scoped>
.header-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.nav-links a {
  margin-right: 1rem;
  text-decoration: none;
  color: var(--text-color);
}
.nav-links a:hover {
  color: var(--primary-color);
}
</style>
