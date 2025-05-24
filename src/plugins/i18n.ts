import { createI18n } from 'vue-i18n'
import en from '../locales/en.json'
import ru from '../locales/ru.json'

const savedLocale = (localStorage.getItem('locale') || 'ru') as 'ru' | 'en'

export const i18n = createI18n({
  locale: savedLocale,
  fallbackLocale: 'en',
  messages: { ru, en },
  legacy: false,
})
