import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CapitaleView from '../views/CapitaleView.vue'
import PopularView from '../views/PopularView.vue'
import RecomandariView from '../views/RecomandariView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/capitale',
      name: 'capitale',
      component: CapitaleView
    },
    {
      path: '/popular',
      name: 'popular',
      component: PopularView
    },
    {
      path: '/recomandari',
      name: 'recomandari',
      component: RecomandariView
    }
  ]
})

export default router
