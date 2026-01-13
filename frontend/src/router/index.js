import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import store from '../store';

const routes = [
	{
		path: '/',
		name: 'Login',
		component: Login,
	},
	{
		path: '/home',
		name: 'Home',
		// Lazy loading for better performance
		component: () => import('../views/Home.vue'),
		meta: { requiresAuth: true, roles: ['Admin', 'Editor', 'User'] },
	},
	{
		path: '/admin',
		name: 'Admin',
		component: () => import('../views/AdminView.vue'),
		meta: { requiresAuth: true, roles: ['Admin'] },
	},
	{
		path: '/editor',
		name: 'Editor',
		component: () => import('../views/EditorView.vue'),
		meta: { requiresAuth: true, roles: ['Admin', 'Editor'] },
	},
];

const router = createRouter({
	history: createWebHistory(),
	routes,
});

router.beforeEach((to, from, next) => {
	const user = store.state.user;
	const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
	const allowedRoles = to.meta.roles;

	if (requiresAuth && !user) {
		return next({ name: 'Login' });
	}

	if (requiresAuth && allowedRoles) {
		const hasPermission = user.roles.some((role) => allowedRoles.includes(role));

		if (!hasPermission) {
			return next({ name: 'Home' });
		}
	}

	next();
});

export default router;
