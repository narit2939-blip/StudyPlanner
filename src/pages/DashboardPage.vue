<template>
  <q-page padding style="max-width: 1000px; margin: 0 auto;">
    <div class="text-h5 text-weight-bold text-primary">สวัสดี, {{ authStore.user?.firstName }}</div>
    <div class="text-grey-7 q-mb-md">ภาพรวมงานและการบ้านของคุณ</div>

    <q-banner v-if="taskStore.errorMessage" class="bg-red-1 text-negative q-mb-md" rounded>
      <template #avatar>
        <q-icon name="error" color="negative" />
      </template>
      {{ taskStore.errorMessage }}
    </q-banner>

    <div v-if="taskStore.loading" class="text-center q-mt-xl">
      <q-spinner-dots color="primary" size="40px" />
    </div>
    <div v-else>
      <div class="row q-col-gutter-md q-mb-md">
        <div v-for="card in cards" :key="card.label" class="col-xs-6 col-md-3">
          <q-card flat bordered class="stat-card">
            <q-card-section class="row items-center">
              <q-icon :name="card.icon" :color="card.color" size="36px" class="q-mr-md" />
              <div>
                <div class="text-h4 text-weight-bold">{{ card.value }}</div>
                <div class="text-caption text-grey-7">{{ card.label }}</div>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
      <q-card flat bordered class="q-mb-md">
        <q-card-section>
          <div class="text-subtitle1 text-weight-bold">ความคืบหน้า</div>
          <div class="bg-grey-3 rounded-borders q-mt-sm" style="height: 16px">
            <div class="bg-positive rounded-borders"
              :style="{ width: Math.round(taskStore.completionRate * 100) + '%', height: '16px' }"></div>
          </div>
          <div class="text-caption text-grey-7 q-mt-xs">
            เสร็จแล้ว {{ Math.round(taskStore.completionRate * 100) }}%
            ({{ taskStore.doneCount }} จาก {{ taskStore.tasks.length }} งาน)
          </div>
        </q-card-section>
      </q-card>
      <q-card flat bordered class="accent-top">
        <q-card-section class="row items-center justify-between">
          <div class="text-subtitle1 text-weight-bold">งานที่ใกล้ถึงกำหนด</div>
          <div>
            <q-btn flat color="primary" label="ดูทั้งหมด" @click="router.push({ name: 'tasks' })" />
            <q-btn color="primary" icon="add" label="เพิ่มงาน" unelevated
              @click="router.push({ name: 'task-new' })" />
          </div>
        </q-card-section>
        <q-separator />
        <q-list separator v-if="taskStore.upcomingTasks.length > 0">
          <q-item v-for="task in taskStore.upcomingTasks" :key="task.id">
            <q-item-section>
              <q-item-label class="text-weight-bold">{{ task.title }}</q-item-label>
              <q-item-label caption>{{ task.course || '-' }} · กำหนดส่ง {{ task.dueDate || '-' }}</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-badge :color="priorityColor[task.priority] ?? 'grey'" :label="task.priority" />
            </q-item-section>
          </q-item>
        </q-list>
        <div v-else class="text-center q-pa-xl text-grey-6">
          <q-icon name="task_alt" size="3em" />
          <div class="q-mt-sm">ไม่มีงานค้าง</div>
        </div>
      </q-card>
    </div>
  </q-page>
</template>
<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useTaskStore } from '@/stores/taskStore'
import { priorityColor } from '@/utils/taskOptions'
const router = useRouter()
const authStore = useAuthStore()
const taskStore = useTaskStore()
const cards = computed(() => [
  { label: 'To do', value: taskStore.todoCount, icon: 'radio_button_unchecked', color: 'grey-7' },
  { label: 'Doing', value: taskStore.doingCount, icon: 'autorenew', color: 'info' },
  { label: 'Done', value: taskStore.doneCount, icon: 'check_circle', color: 'positive' },
  { label: 'Overdue', value: taskStore.overdueCount, icon: 'alarm', color: 'negative' }
])
onMounted(() => {
  taskStore.fetchTasks()
})
</script>
