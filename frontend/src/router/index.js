import { createRouter, createWebHistory } from "vue-router"
import { useStore } from "vuex"
import Login from "../views/Login.vue"

const routes = [
	{
		path: "/",
		name: "Login",
		component: Login,
		meta: { requiresAuth: false }
	},
	{
		path: "/home",
		name: "Home",
		component: () => import("../views/Home.vue"),
		meta: { 
			requiresAuth: true,
			allowedRoles: ['regular_user', 'editor_user', 'admin_user']
		}
	},
	{
		path: "/admin",
		name: "Admin",
		component: () => import("../views/AdminView.vue"),
		meta: { 
			requiresAuth: true,
			allowedRoles: ['admin_user']
		}
	},
	{
		path: "/editor",
		name: "Editor",
		component: () => import("../views/EditorView.vue"),
		meta: { 
			requiresAuth: true,
			allowedRoles: ['editor_user', 'admin_user']
		}
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

router.beforeEach((to, from, next) => {
	const store = useStore()
	
	if (to.meta.requiresAuth) {
		if (!store.getters.isAuthenticated) {
			next('/')
			return
		}
		
		if (to.meta.allowedRoles) {
			const userRoles = store.getters.userRoles
			const hasAccess = to.meta.allowedRoles.some(role => userRoles.includes(role))
			
			if (!hasAccess) {
				next('/home')
				return
			}
		}
	}
	
	next()
})

export default router
