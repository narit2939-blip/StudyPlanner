<template>
  <q-page padding style="max-width: 1100px; margin: 0 auto;">
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5 text-weight-bold text-primary">งานทั้งหมด</div>
        <div class="text-grey-7">เพิ่ม แก้ไข ลบ และติดตามสถานะงาน</div>
      </div>
      <q-btn color="primary" icon="add" label="เพิ่มงาน" unelevated
        @click="router.push({ name: 'task-new' })" />
    </div>
    <q-banner v-if="taskStore.errorMessage" class="bg-red-1 text-negative q-mb-md" rounded>
      <template #avatar>
        <q-icon name="error" color="negative" />
      </template>
      {{ taskStore.errorMessage }}
    </q-banner>
    <q-btn-group class="q-mb-md">
      <q-btn v-for="option in filterOptions" :key="option.value" :label="option.label" unelevated
        :color="statusFilter === option.value ? 'primary' : 'white'"
        :text-color="statusFilter === option.value ? 'white' : 'primary'"
        @click="statusFilter = option.value" />
    </q-btn-group>
    <q-table title="รายการงาน" :rows="filteredRows" :columns="columns" row-key="id"
      :filter="filterText" :loading="taskStore.loading" flat bordered>
      <template v-slot:top-right>
        <q-input borderless dense debounce="300" v-model="filterText" placeholder="ค้นหา">
          <template v-slot:append>
            <q-icon name="search" />
          </template>
        </q-input>
      </template>
      <template v-slot:body-cell-dueDate="props">
        <q-td :props="props">
          <span :class="isOverdue(props.row) ? 'text-negative text-weight-bold' : ''">
            {{ props.row.dueDate || '-' }}
          </span>
        </q-td>
      </template>

      <template v-slot:body-cell-priority="props">
        <q-td :props="props">
          <q-badge :color="priorityColor[props.row.priority] ?? 'grey'" :label="props.row.priority" />
        </q-td>
      </template>

      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-chip :color="statusColor[props.row.status] ?? 'grey'" text-color="white" dense>
            {{ props.row.status }}
          </q-chip>
        </q-td>
      </template>
      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <q-btn flat round dense size="sm"
            :color="props.row.status === 'Done' ? 'positive' : 'grey-6'" icon="check_circle"
            @click="onToggle(props.row)" />
          <q-btn flat round dense size="sm" color="primary" icon="edit"
            @click="router.push({ name: 'task-edit', params: { id: props.row.id } })" />
          <q-btn flat round dense size="sm" color="negative" icon="delete_outline"
            @click="onDelete(props.row)" />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useTaskStore } from '@/stores/taskStore'
import { todayString } from '@/utils/date'
import { priorityColor, statusColor } from '@/utils/taskOptions'
const router = useRouter()
const $q = useQuasar()
const taskStore = useTaskStore()
const filterText = ref('')
const statusFilter = ref('All')
const filterOptions = [
  { label: 'ทั้งหมด', value: 'All' },
  { label: 'ยังไม่เริ่มทำ', value: 'To do' },
  { label: 'กำลังทำ', value: 'Doing' },
  { label: 'เสร็จแล้ว', value: 'Done' }
]
const columns = [
  { name: 'title', label: 'Task', field: 'title', align: 'left', sortable: true },
  { name: 'course', label: 'Course', field: 'course', align: 'left', sortable: true },
  { name: 'dueDate', label: 'Due date', field: 'dueDate', align: 'center', sortable: true },
  { name: 'priority', label: 'Priority', field: 'priority', align: 'center' },
  { name: 'status', label: 'Status', field: 'status', align: 'center' },
  { name: 'actions', label: 'Actions', field: 'id', align: 'center' }
]
const filteredRows = computed(() => {
  if (statusFilter.value === 'All') {
    return taskStore.tasks
  }
  return taskStore.tasks.filter(t => t.status === statusFilter.value)
})
const isOverdue = (task) => {
  return task.status !== 'Done' && !!task.dueDate && task.dueDate < todayString()
}
const onToggle = async (task) => {
  const ok = await taskStore.toggleDone(task)
  if (ok) {
    $q.notify({ type: 'positive', message: 'อัปเดตสถานะแล้ว' })
  }
}
const onDelete = (task) => {
  $q.dialog({
    title: 'Confirm Delete',
    message: `ต้องการลบงาน "${task.title}" ใช่หรือไม่`,
    cancel: true,
    persistent: true
  }).onOk(async () => {
    const ok = await taskStore.removeTask(task.id)
    if (ok) {
      $q.notify({ type: 'positive', icon: 'delete', message: 'ลบงานแล้ว' })
    }
  })
}
onMounted(() => {
  taskStore.fetchTasks()
})
</script>