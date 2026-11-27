import { api } from '@/boot/axios'
export const getTasks = (userId) => {
  return api.get('/tasks', { params: { userId } })
}
export const getTask = (id) => {
  return api.get(`/tasks/${id}`)
}
export const createTask = (data) => {
  return api.post('/tasks', data)
}
export const updateTask = (id, data) => {
  return api.put(`/tasks/${id}`, data)
}
export const deleteTask = (id) => {
  return api.delete(`/tasks/${id}`)
}
