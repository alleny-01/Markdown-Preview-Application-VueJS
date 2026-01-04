import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import MarkdownEditor from './components/MarkdownEditor.vue'
import ErrorTest from './pages/ErrorTest.vue'
import NotFound from './pages/NotFound.vue'
import './styles/main.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: MarkdownEditor },
    { path: '/error-test', component: ErrorTest },
    { path: '/:pathMatch(.*)*', component: NotFound }
  ]
})

const app = createApp(App)
app.use(router)
app.mount('#app')
