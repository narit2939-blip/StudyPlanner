import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as loginService, getMe } from '@/services/auth.service'
export const useAuthStore = defineStore('planner-auth', () => {
  const user = ref(null)
  const accessToken = ref(null)
  const loading = ref(false)
  const errorMessage = ref('')
  const isAuthenticated = computed(() => accessToken.value !== null)
  const fullName = computed(() => {
    return user.value ? `${user.value.firstName} ${user.value.lastName}` : ''
  })
  const login = async (username, password) => {
    loading.value = true
    errorMessage.value = ''
    try {
      const response = await loginService(username, password)
      accessToken.value = response.data.accessToken
      user.value = {
        id: response.data.id,
        username: response.data.username,
        email: response.data.email,
        firstName: response.data.firstName,
        lastName: response.data.lastName,
        image: response.data.image
      }
      return true
    } catch (error) {
      if (error.response) {
        errorMessage.value =
          error.response.data?.message ?? `Server Error (${error.response.status})`
      } else if (error.request) {
        errorMessage.value = 'Unable to connect to the server.'
      } else {
        errorMessage.value = error.message
      }
      return false
    } finally {
      loading.value = false
    }
  }
  const logout = () => {
    accessToken.value = null
    user.value = null
    errorMessage.value = ''
    loading.value = false
  }
  const checkAuth = async () => {
    if (!accessToken.value) {
      return false
    }

    try {
      await getMe()
      return true
    } catch {
      logout()
      return false
    }
  }
  return {
    user, accessToken, loading, errorMessage,
    isAuthenticated, fullName,
    login, logout, checkAuth
  }
}, {
  persist: {
    pick: ['accessToken', 'user']
  }
})
