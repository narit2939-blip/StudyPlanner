<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="app-header text-white">
      <div class="row items-center q-pa-sm">
        <q-icon name="event_note" size="sm" class="q-mr-sm" />
        <div class="text-h6 text-weight-bold">{{ appTitle }}</div>
        <q-space />
        <template v-if="authStore.isAuthenticated">
          <q-avatar size="32px" color="white" text-color="primary" class="q-mr-sm text-weight-bold">
            {{ initials }}
          </q-avatar>
          <span class="q-mr-sm">{{ authStore.fullName }}</span>
          <q-btn flat round dense icon="logout" @click="onLogout" />
        </template>
        <q-btn
          v-else
          outline
          dense
          color="white"
          icon="login"
          label="Login"
          class="q-px-sm"
          @click="goTo('login')"
        />
      </div>
      <div class="row items-center q-px-sm q-pb-sm">
        <q-btn v-for="item in menu" :key="item.name" dense class="q-mr-sm"
          :icon="item.icon" :label="item.label"
          :flat="!isActive(item)" :unelevated="isActive(item)"
          :color="isActive(item) ? 'white' : undefined"
          :text-color="isActive(item) ? 'primary' : undefined"
          @click="goTo(item.name)" />
      </div>
    </q-header>
    <q-page-container>
      <router-view :key="route.fullPath" />
    </q-page-container>
    <q-footer class="bg-teal-1 text-teal-9 text-center text-caption q-py-xs">
      {{ appTitle }} · Lab8 968-362 Front-end Development
    </q-footer>
  </q-layout>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/authStore'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const authStore = useAuthStore()
const appTitle = import.meta.env.QCLI_APP_TITLE || 'StudyPlanner'

const menu = [
  { name: 'dashboard', label: 'Dashboard', icon: 'dashboard', match: ['dashboard'] },
  { name: 'tasks', label: 'Tasks', icon: 'checklist', match: ['tasks', 'task-new', 'task-edit'] },
  { name: 'profile', label: 'Profile', icon: 'person', match: ['profile'] }
]

const initials = computed(() => {
  const u = authStore.user
  return u ? `${u.firstName?.[0] ?? ''}${u.lastName?.[0] ?? ''}` : ''
})

const isActive = (item) => {
  return item.match.includes(route.name)
}

const goTo = (name) => {
  router.push({ name: name })
}

const onLogout = () => {
  $q.dialog({
    title: 'Logout',
    message: 'Are you sure you want to logout?',
    cancel: true,
    persistent: true
  }).onOk(() => {
    authStore.logout()
    $q.notify({
      type: 'positive',
      message: 'Logout successful.'
    })
    router.replace({ name: 'dashboard' })
  })
}

onMounted(() => {
  document.title = appTitle
})
</script>