import axios from 'axios'
import { ref } from 'vue'


export const roleNames = { admin: 'ผู้ดูแลระบบ', staff: 'พนักงาน', user: 'ผู้เข้าพัก' }
export const statusNames = { booked: 'ยืนยันแล้ว', checked_in: 'เช็คอินแล้ว', checked_out: 'เสร็จสิ้น', cancelled: 'ยกเลิกแล้ว' }
export const roomStatusNames = { available: 'ว่าง', occupied: 'มีผู้พัก', maintenance: 'ปิดซ่อม' }


export const getToken = () => localStorage.getItem('token')
export const getRole = () => localStorage.getItem('role')
export const getName = () => localStorage.getItem('name')
export const canAccess = (roles) => !roles || roles.includes(getRole())
export const clearSession = () => localStorage.clear()

export function saveSession({ token, user }) {
  localStorage.setItem('token', token)
  localStorage.setItem('role', user.role)
  localStorage.setItem('name', user.full_name)
}

export const toast = ref({ show: false })
export const busy = ref(false)
const notify = (text, color = 'success') => (toast.value = { show: true, text, color })
const fail = (err) => notify(err.response?.data?.message || 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้', 'error')


export async function send(call, successMessage) {
  busy.value = true
  try {
    await call()
    if (successMessage) notify(successMessage)
    return true
  } catch (err) {
    fail(err)
    return false
  } finally {
    busy.value = false
  }
}


export function setupAxios() {
  axios.interceptors.request.use((config) => {
    if (getToken()) config.headers.Authorization = `Bearer ${getToken()}`
    return config
  })
  axios.interceptors.response.use(
    (res) => res.data.data,
    (err) => {
      if (err.response?.status === 401 && getToken()) {
        clearSession()
        location.href = '/'
      }
      return Promise.reject(err)
    },
  )
}


export const cols = (columns) => Object.entries(columns).map(([key, title]) => ({ key, title }))

// ดึงรายการจาก url (เรียก load() เพื่อโหลดใหม่)
export function useList(url) {
  const items = ref([])
  const loading = ref(true)
  const load = () => {
    loading.value = true
    return axios.get(url).then((data) => (items.value = data)).catch(fail).finally(() => (loading.value = false))
  }
  load()
  return { items, loading, load }
}
