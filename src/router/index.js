import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/von',
    name: 'von',
    component: () => import('../views/VonView.vue')
  },
  {
    path: '/showif',
    name: 'showif',
    component: () => import('../views/ShowIf.vue')
  },
  {
    path: '/bind',
    name: 'bind',
    component: () => import('../views/BindView.vue')
  },
  {
    path: '/notebook',
    name: 'notebook',
    component: () => import('../views/NoteBookView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
