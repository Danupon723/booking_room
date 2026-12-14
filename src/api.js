import axios from 'axios';
import {ref} from 'vue';

export const roleName = {admin:'ผู้ดูเเลระบบ',staff:'พนักงาน', guest:'ผู้เข้าพัก'};
export const getToken = () => localStorage.getItem('token');
export const getRole = () => localStorage.getItem('role');
export const canAccess = (roles) => !roles || roles.includes(getRole())

export function saveSession ({token,role}){
    localStorage.setItem('token', token)
    localStorage.setItem('role', role)
} 

export const clearSession = () => ['token','role'].forEach((key) => localStorage.removeItem(key)) 

export const toast = ref({show:false})
export const busy = ref(false)
const notify = (text,color = 'success') => (toast.value = {show:true , text,color})

export async function send(call , successMessage) {
    busy.value = true;
    try{
    await call()
    if(successMessage) notify(successMessage)
        return true
    }catch(err){
        notify(err.response?.data?.message || 'เกิดข้อผิดพลาด')
        return false
    }finally{
        busy.value = false
    }
}


export function setupAxios(){
    axios.interceptors.request.use((config)=>{
        if(getToken()) config.headers.Authorization = `Bearer ${getToken()}`
        return config
    })
}

export const cols = (columns) => Object.entries(columns).map(([key, title]) => ({ key, title }))

export function useList(url){
    const items = ref([])
    const loading = ref(true)
    axios.get(url).then((res)=>{
        items.value = res.data
        loading.value = false
    })
    return{items , loading }
}


