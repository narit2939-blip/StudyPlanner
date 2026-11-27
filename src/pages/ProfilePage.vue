<template>
  <q-page padding style="max-width: 600px; margin: 0 auto;">
    <div class="text-h5 text-weight-bold text-primary q-mb-md">โปรไฟล์</div>
    <q-banner v-if="errorMessage" class="bg-red-1 text-negative q-mb-md" rounded>
      <template #avatar>
        <q-icon name="error" color="negative" />
      </template>
      {{ errorMessage }}
    </q-banner>
    <div v-if="loading" class="row justify-center q-mt-xl">
      <q-spinner-dots color="primary" size="40px" />
    </div>
    <q-card flat bordered v-else-if="profile" class="accent-top">
      <q-card-section class="row items-center">
        <q-avatar size="72px" color="primary" text-color="white" class="q-mr-md">
          <img v-if="profile.image" :src="profile.image" />
          <span v-else>{{ profile.firstName?.[0] }}</span>
        </q-avatar>
        <div>
          <div class="text-h6">{{ profile.firstName }} {{ profile.lastName }}</div>
          <q-badge color="secondary" label="Student" />
        </div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div><strong>ID:</strong> {{ profile.id }}</div>
        <div><strong>Username:</strong> {{ profile.username }}</div>
        <div><strong>Email:</strong> {{ profile.email }}</div>
      </q-card-section>
    </q-card>
  </q-page>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { getMe } from '@/services/auth.service'
const profile = ref(null)
const loading = ref(false)
const errorMessage = ref('')
onMounted(async () => {
  loading.value = true
  try {
    const response = await getMe()
    profile.value = response.data
  } catch (error) {
    errorMessage.value = error.response?.data?.message ?? 'Unable to load profile.'
    console.error(error)
  } finally {
    loading.value = false
  }
})
</script>
