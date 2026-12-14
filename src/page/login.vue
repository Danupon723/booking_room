<template>
  <v-container class="d-flex align-center justify-center h-screen">
    <v-card width="400" title="เข้าสู่ระบบ">
      <v-form class="pa-4" @submit.prevent="login">
        <v-text-field v-model="form.email" type="email" label="อีเมล" />
        <v-text-field v-model="form.password" type="password" label="รหัสผ่าน" />
        <v-btn type="submit" color="primary" block :loading="busy">เข้าสู่ระบบ</v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { busy, send, saveSession } from '../api'

const router = useRouter()
const form = reactive({ email: '', password: '' })

async function login() {
  const ok = await send(async () => {
    // TODO: ปรับ URL ให้ตรงกับ backend จริง
    const { data } = await axios.post('/api/login', form)
    saveSession(data)
  }, 'เข้าสู่ระบบสำเร็จ')
  if (ok) router.push('/app')
}
</script>
