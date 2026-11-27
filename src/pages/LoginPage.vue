<template>
  <q-layout view="hHh lpR fFf">
    <q-page-container>
      <q-page class="flex flex-center login-bg q-pa-md">
        <q-card class="q-pa-lg shadow-3" style="width: 100%; max-width: 400px;">
          <div class="text-center q-mb-md">
            <q-avatar size="64px" color="primary" text-color="white" icon="event_note" />
            <div class="text-h5 text-weight-bold text-primary q-mt-sm">{{ appTitle }}</div>
            <div class="text-caption text-grey-7">วางแผนงานและการบ้านของคุณ</div>
          </div>
          <q-banner v-if="authStore.errorMessage" class="bg-red-1 text-negative q-mb-md" rounded>
            <template #avatar>
              <q-icon name="error" color="negative" />
            </template>
            {{ authStore.errorMessage }}
          </q-banner>
          <q-form @submit.prevent="onLogin">
            <q-input v-model="username" label="Username" outlined dense class="q-mb-sm"
              :rules="[val => !!val || 'กรุณากรอก Username']">
              <template v-slot:prepend>
                <q-icon name="person" color="primary" />
              </template>
            </q-input>

            <q-input v-model="password" :type="isPwd ? 'password' : 'text'" label="Password"
              outlined dense :rules="[val => !!val || 'กรุณากรอก Password']">
              <template v-slot:prepend>
                <q-icon name="lock" color="primary" />
              </template>
              <template v-slot:append>
                <q-icon :name="isPwd ? 'visibility' : 'visibility_off'" style="cursor: pointer"
                  @click="isPwd = !isPwd" />
              </template>
            </q-input>

            <q-btn type="submit" color="primary" label="Login" icon="login" size="lg"
              class="q-mt-md text-weight-bold" style="width: 100%" unelevated
              :loading="authStore.loading" />
          </q-form>

          <div class="bg-teal-1 text-teal-9 q-pa-sm q-mt-md rounded-borders text-caption"
            style="text-align: left">
            <div class="text-weight-bold">บัญชีทดลอง</div>
            <div>Username: User · Password: 123456</div>
          </div>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/authStore'
const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const appTitle = import.meta.env.QCLI_APP_TITLE || 'StudyPlanner'
const username = ref('')
const password = ref('')
const isPwd = ref(true)
const onLogin = async () => {
  const success = await authStore.login(username.value, password.value)
  if (success) {
    $q.notify({
      type: 'positive',
      icon: 'check_circle',
      message: `Welcome back, ${authStore.user.firstName}!`
    })
    const redirect = route.query.redirect
    if (typeof redirect === 'string' && redirect.startsWith('/')) {
      router.push(redirect)
    } else {
      router.push({ name: 'dashboard' })
    }
  }
}
onMounted(() => {
  document.title = appTitle
  authStore.errorMessage = ''
})
</script>
