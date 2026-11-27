<template>
  <q-page padding style="max-width: 700px; margin: 0 auto;">
    <div class="text-h5 text-weight-bold text-primary q-mb-md">
      {{ isEdit ? 'แก้ไขงาน' : 'เพิ่มงานใหม่' }}
    </div>
    <q-banner v-if="taskStore.errorMessage" class="bg-red-1 text-negative q-mb-md" rounded>
      <template #avatar>
        <q-icon name="error" color="negative" />
      </template>
      {{ taskStore.errorMessage }}
    </q-banner>
    <div v-if="loadingForm" class="text-center q-mt-xl">
      <q-spinner-dots color="primary" size="40px" />
    </div>
    <q-card v-else flat bordered class="q-pa-md accent-top">
      <q-form @submit.prevent="onSubmit">
        <q-input v-model="form.title" outlined label="ชื่องาน *" class="q-mb-sm"
          :rules="[val => !!val || 'กรุณากรอกชื่องาน']" />
        <q-input v-model="form.course" outlined label="รายวิชา" class="q-mb-sm" />
        <div class="text-caption text-grey-7">กำหนดส่ง *</div>
        <q-input v-model="form.dueDate" outlined type="date" class="q-mb-sm"
          :rules="[val => !!val || 'กรุณาเลือกวันที่']" />
        <div class="row q-col-gutter-sm">
          <div class="col-xs-12 col-sm-6">
            <q-select outlined v-model="form.priority" :options="prioritySelectOptions"
              emit-value map-options label="ความสำคัญ" />
          </div>
          <div class="col-xs-12 col-sm-6">
            <q-select outlined v-model="form.status" :options="statusSelectOptions"
              emit-value map-options label="สถานะ" />
          </div>
        </div>
        <div class="row justify-end q-mt-md">
          <q-btn flat label="ยกเลิก" color="grey-8" @click="router.push({ name: 'tasks' })" />
          <q-btn type="submit" color="primary" icon="save" unelevated class="q-ml-sm"
            :label="isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มงาน'" :loading="taskStore.loading" />
        </div>
      </q-form>
    </q-card>
  </q-page>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useTaskStore } from '@/stores/taskStore'
const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const taskStore = useTaskStore()
const isEdit = computed(() => route.name === 'task-edit')
const taskId = computed(() => route.params.id)
const loadingForm = ref(false)
const prioritySelectOptions = [
  { label: 'ต่ำ', value: 'Low' },
  { label: 'ปานกลาง', value: 'Medium' },
  { label: 'สูง', value: 'High' }
]
const statusSelectOptions = [
  { label: 'ยังไม่เริ่มทำ', value: 'To do' },
  { label: 'กำลังทำ', value: 'Doing' },
  { label: 'เสร็จแล้ว', value: 'Done' }
]
const form = ref({
  title: '',
  course: '',
  dueDate: '',
  priority: 'Medium',
  status: 'To do'
})
onMounted(async () => {
  taskStore.errorMessage = ''
  if (!isEdit.value) {
    return
  }
  loadingForm.value = true
  let task = taskStore.tasks.find(t => String(t.id) === String(taskId.value))
  if (!task) {
    task = await taskStore.fetchTaskById(taskId.value)
  }
  loadingForm.value = false
  if (!task) {
    $q.notify({ type: 'negative', message: 'ไม่พบงานที่ต้องการแก้ไข' })
    router.replace({ name: 'tasks' })
    return
  }
  form.value = {
    title: task.title,
    course: task.course,
    dueDate: task.dueDate,
    priority: task.priority,
    status: task.status
  }
})
const onSubmit = async () => {
  const data = {
    title: form.value.title,
    course: form.value.course,
    dueDate: form.value.dueDate,
    priority: form.value.priority,
    status: form.value.status,
    note: ''
  }
  const ok = isEdit.value
    ? await taskStore.editTask(taskId.value, data)
    : await taskStore.addTask(data)
  if (ok) {
    $q.notify({
      type: 'positive',
      message: isEdit.value ? 'บันทึกการแก้ไขแล้ว' : 'เพิ่มงานเรียบร้อย'
    })
    router.push({ name: 'tasks' })
  }
}
</script>