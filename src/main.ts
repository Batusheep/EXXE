import '@/app/styles/main.css'
import { createApp } from 'vue'
import App from '@/app/App.vue'
import { router } from '@/app/providers/router'

createApp(App).use(router).mount('#app')
