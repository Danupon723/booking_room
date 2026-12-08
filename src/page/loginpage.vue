<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card class="pa-6" elevation="8" rounded="lg">
          <div class="text-center mb-6">
            <v-icon icon="mdi-door-open" size="56" color="primary" />
            <h1 class="text-h5 font-weight-bold mt-2">ระบบจองห้องพัก</h1>
            <p class="text-medium-emphasis">เข้าสู่ระบบเพื่อดำเนินการต่อ</p>
          </div>

          <v-form ref="form" @submit.prevent="login">
            <v-text-field
              v-model="username"
              label="ชื่อผู้ใช้"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              :rules="[required]"
              autocomplete="username"
              class="mb-2"
            />
            <v-text-field
              v-model="password"
              label="รหัสผ่าน"
              prepend-inner-icon="mdi-lock"
              :type="showPassword ? 'text' : 'password'"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
              variant="outlined"
              :rules="[required]"
              autocomplete="current-password"
              class="mb-4"
            />
            <v-btn type="submit" color="primary" size="large" block :loading="busy">
              เข้าสู่ระบบ
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { send, busy, saveSession } from '../api'

// แก้ URL ให้ตรงกับ backend
const LOGIN_URL = '/api/login'

const router = useRouter()
const form = ref()
const username = ref('')
const password = ref('')
const showPassword = ref(false)

const required = (v) => !!v || 'กรุณากรอกข้อมูล'

async function login() {
  const { valid } = await form.value.validate()
  if (!valid) return

  const ok = await send(async () => {
    const res = await axios.post(LOGIN_URL, { username: username.value, password: password.value })
    saveSession(res.data) // คาดว่า backend ส่ง { token, role }
  }, 'เข้าสู่ระบบสำเร็จ')

  if (ok) router.push('/app')
}
</script>
