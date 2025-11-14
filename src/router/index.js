import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/modelling',
    name: 'Modelling',
    component: () => import(/* webpackChunkName: "modelling" */ '../views/Modelling.vue')
  },
  {
    path: '/buildScene',
    name: 'BuildScene',
    component: () => import(/* webpackChunkName: "modelling" */ '../views/BuildScene.vue')
  },
  {
    path: '/projectScene',
    name: 'ProjectScene',
    component: () => import(/* webpackChunkName: "modelling" */ '../views/ProjectScene.vue')
  },
  {
    path: '/measurement',
    name: 'Measurement',
    component: () => import(/* webpackChunkName: "modelling" */ '../views/Measurement.vue')
  },
  {
    path: '/angle',
    name: 'Angle',
    component: () => import(/* webpackChunkName: "modelling" */ '../views/Angle.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
