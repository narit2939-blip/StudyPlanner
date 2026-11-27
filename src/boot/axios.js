import { defineBoot } from '#q-app'
import axios from 'axios'
import { useAuthStore } from '@/stores/authStore'
const api = axios.create({
  baseURL: import.meta.env.QCLI_API_URL || 'http://localhost:3000',
})
const authApi = axios.create({
  baseURL: import.meta.env.QCLI_AUTH_URL || 'https://dummyjson.com',
})
authApi.interceptors.request.use((config) => {
  const authStore = useAuthStore()
  if (authStore.accessToken) {
    config.headers['Authorization'] = `Bearer ${authStore.accessToken}`
  }
  return config
}, (error) => { return Promise.reject(error) })

export default defineBoot(async ({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
  app.config.globalProperties.$authApi = authApi
})

export { api, authApi }
