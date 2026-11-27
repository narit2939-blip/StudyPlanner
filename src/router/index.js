import { defineRouter } from '#q-app'
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'
import { Notify } from 'quasar'
import routes from './routes.js'
import { useAuthStore } from '../stores/authStore'
export default defineRouter(() => {
  const createHistory = import.meta.env.QUASAR_SERVER
    ? createMemoryHistory
    : import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
  })
  Router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      Notify.create({
        type: 'warning',
        message: 'Please login first.'
      })
      next({ name: 'login', query: { redirect: to.fullPath } })
    } else if (to.meta.guestOnly && authStore.isAuthenticated) {
      next({ name: 'dashboard' })
    } else {
      next()
    }
  })
  return Router
})
