import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import { i18n } from './plugins/i18n'
import { router } from './router'
import { createPinia } from 'pinia'

import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'

// Theme link
const themeLink = document.createElement('link')
themeLink.id = 'theme-link'
themeLink.rel = 'stylesheet'
document.head.appendChild(themeLink)

const app = createApp(App)
const pinia = createPinia()

app.use(PrimeVue, { ripple: true })
app.use(i18n)
app.use(router)
app.use(pinia)

// Global component registration has been removed.
// Components should be imported locally where they are used.

app.mount('#app')
