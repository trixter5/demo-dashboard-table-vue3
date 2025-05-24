import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    darkMode: (localStorage.getItem('theme') === 'dark') as boolean,
    locale: (localStorage.getItem('locale') || 'ru') as string,
  }),

  actions: {
    toggleTheme() {
      this.darkMode = !this.darkMode
      localStorage.setItem('theme', this.darkMode ? 'dark' : 'light')
      this.applyTheme()
    },

    setLocale(lang: string) {
      this.locale = lang
      localStorage.setItem('locale', lang)
    },

    applyTheme() {
      const link = document.getElementById('theme-link') as HTMLLinkElement
      if (this.darkMode) {
        link.href =
          'https://unpkg.com/primevue@^3/resources/themes/lara-dark-blue/theme.css'
      } else {
        link.href =
          'https://unpkg.com/primevue@^3/resources/themes/lara-light-blue/theme.css'
      }
    },
  },
})
