import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'
import Login from '../views/Login.vue'

const routes = [
  { path: '/', name: 'Login', component: Login },
  { path: '/home', name: 'Home', component: () => import('../views/Home.vue'), meta: { roles: ['User','Editor','Admin'] } },
  { path: '/editor', name: 'Editor', component: () => import('../views/EditorView.vue'), meta: { roles: ['Editor','Admin'] } },
  { path: '/admin', name: 'Admin', component: () => import('../views/AdminView.vue'), meta: { roles: ['Admin'] } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.name === 'Login') return next()

  const user = store.state.user
  if (!user) return next({ name: 'Login' })
  if (user.status === 'Deleted') return next({ name: 'Login' })

  const required = to.meta?.roles
  if (!required || required.length === 0) return next()

  const ok = (user.roles || []).some(r => required.includes(r))
  if (ok) return next()
  return next({ name: 'Home' })
})

export default router
