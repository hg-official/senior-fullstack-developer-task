import { createRouter, createWebHistory } from 'vue-router';
import Login from '@/views/Login.vue';
import store from '@/store';

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login,
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { roles: ['regular', 'editor', 'admin'] },
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/AdminView.vue'),
    meta: { roles: ['admin'] },
  },
  {
    path: '/editor',
    name: 'Editor',
    component: () => import('@/views/EditorView.vue'),
    meta: { roles: ['editor', 'admin'] },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  await store.dispatch('initSession');

  if (to.name === 'Login') {
    if (store.getters.isAuthenticated) {
      return { name: 'Home' };
    }

    return true;
  }

  if (!store.getters.isAuthenticated) {
    return { name: 'Login', query: { redirect: to.fullPath } };
  }

  const requiredRoles = to.meta?.roles ?? [];
  if (requiredRoles.length > 0 && !store.getters.hasAnyRole(requiredRoles)) {
    return { name: 'Home' };
  }

  return true;
});

export default router;
