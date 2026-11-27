import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { todayString } from '@/utils/date'
import {
  getTasks, getTask, createTask, updateTask, deleteTask
} from '@/services/task.service'
export const useTaskStore = defineStore('task', () => {
  const authStore = useAuthStore()
  const tasks = ref([])
  const loading = ref(false)
  const errorMessage = ref('')
  const todoCount = computed(() => tasks.value.filter(t => t.status === 'To do').length)
  const doingCount = computed(() => tasks.value.filter(t => t.status === 'Doing').length)
  const doneCount = computed(() => tasks.value.filter(t => t.status === 'Done').length)
  const overdueCount = computed(() => {
    const today = todayString()
    return tasks.value.filter(t => t.status !== 'Done' && t.dueDate && t.dueDate < today).length
  })
  const completionRate = computed(() => {
    if (tasks.value.length === 0) return 0
    return doneCount.value / tasks.value.length
  })
  const upcomingTasks = computed(() => {
    return tasks.value
      .filter(t => t.status !== 'Done')
      .sort((a, b) => ((a.dueDate || '9999') < (b.dueDate || '9999') ? -1 : 1))
      .slice(0, 5)
  })
  const setError = (error) => {
    if (error.response) {
      errorMessage.value = `Server Error (${error.response.status})`
    } else if (error.request) {
      errorMessage.value = 'Unable to connect to the server.'
    } else {
      errorMessage.value = error.message
    }
    console.error(error)
  }
  const buildPayload = (data) => {
    return {
      title: data.title,
      course: data.course,
      dueDate: data.dueDate,
      priority: data.priority,
      status: data.status,
      note: data.note,
      userId: authStore.user.id
    }
  }
  const isMine = (task) => {
    return String(task.userId) === String(authStore.user?.id)
  }
  const fetchTasks = async () => {
    loading.value = true
    errorMessage.value = ''
    try {
      const response = await getTasks(authStore.user?.id)
      tasks.value = response.data.filter(isMine)
    } catch (error) {
      if (error.response?.status === 404) {
        tasks.value = []
      } else {
        setError(error)
      }
    } finally {
      loading.value = false
    }
  }
  const fetchTaskById = async (id) => {
    errorMessage.value = ''
    try {
      const response = await getTask(id)
      return isMine(response.data) ? response.data : null
    } catch (error) {
      if (error.response?.status !== 404) {
        setError(error)
      }
      return null
    }
  }
  const addTask = async (data) => {
    loading.value = true
    errorMessage.value = ''
    try {
      const response = await createTask(buildPayload(data))
      tasks.value.push(response.data)
      return true
    } catch (error) {
      setError(error)
      return false
    } finally {
      loading.value = false
    }
  }
  const editTask = async (id, data) => {
    loading.value = true
    errorMessage.value = ''
    try {
      const response = await updateTask(id, buildPayload(data))
      const index = tasks.value.findIndex(t => t.id === id)
      if (index !== -1) {
        tasks.value[index] = response.data
      }
      return true
    } catch (error) {
      setError(error)
      return false
    } finally {
      loading.value = false
    }
  }
  const toggleDone = async (task) => {
    const newStatus = task.status === 'Done' ? 'To do' : 'Done'
    return editTask(task.id, {
      title: task.title,
      course: task.course,
      dueDate: task.dueDate,
      priority: task.priority,
      status: newStatus,
      note: task.note
    })
  }
  const removeTask = async (id) => {
    loading.value = true
    errorMessage.value = ''
    try {
      await deleteTask(id)
      tasks.value = tasks.value.filter(t => t.id !== id)
      return true
    } catch (error) {
      setError(error)
      return false
    } finally {
      loading.value = false
    }
  }
  return {
    tasks, loading, errorMessage,
    todoCount, doingCount, doneCount, overdueCount, completionRate, upcomingTasks,
    fetchTasks, fetchTaskById, addTask, editTask, toggleDone, removeTask
  }
})
