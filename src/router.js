import { createRouter, createWebHistory } from 'vue-router'
import { getToken, canAccess } from './api'

const page = (file) => () => import(`./page/${file}.vue`)
const STAFF = ['staff', 'admin']


const appPages = [

].map(([file, title, icon, roles]) => ({
  path: file === 'home' ? '' : file,
  component: page(file),
  meta: { title, icon, roles },
}))

export const menuItems = () =>
  appPages.filter((p) => canAccess(p.meta.roles)).map((p) => ({ ...p.meta, to: `/app/${p.path}` }))

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {path:'/', component:page('loginpage') , meta:{public:true}},
  ]

})

router.beforeEach((to) => {
  if (to.meta.public) return getToken() ? '/app' : true
  if (!getToken()) return to.path === '/' ? true : '/'
  if (!canAccess(to.meta.roles)) return '/app'
})

export default router
