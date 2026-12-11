import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import LearnView from './views/LearnView.vue'
import LabView from './views/LabView.vue'
import ArchiveView from './views/ArchiveView.vue'
import ProfileView from './views/ProfileView.vue'
import './styles/main.css'
import './styles/grain.css'
import './styles/cinema-theme.css'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
  routes: [
    { path: '/', component: HomeView },
    { path: '/learn', component: LearnView },
    { path: '/lab', component: LabView },
    { path: '/archive', component: ArchiveView },
    { path: '/profile', component: ProfileView },
  ],
})

createApp(App).use(router).mount('#app')
