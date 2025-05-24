<template>
  <div class="language-switcher">
    <SelectButton
      v-model="locale"
      :options="languageOptions"
      optionLabel="icon"
      optionValue="value"
      aria-labelledby="basic"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores/ui'
import SelectButton from 'primevue/selectbutton'

const uiStore = useUiStore()
const { locale } = useI18n()

const languageOptions = ref([
  { icon: '🇷🇺', value: 'ru' },
  { icon: '🇺🇸', value: 'en' },
])

// Sync with Pinia store when i18n locale changes
watch(locale, (newLocale) => {
  uiStore.setLocale(newLocale)
})

// Set initial locale from store
locale.value = uiStore.locale
</script>

<style scoped>
/* Scoped styles can be added if further customization is needed */
</style>
