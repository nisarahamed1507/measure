import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/measurement',
    name: 'Measurement',
    component: () => import(/* webpackChunkName: "modelling" */ '../views/Measurement.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
