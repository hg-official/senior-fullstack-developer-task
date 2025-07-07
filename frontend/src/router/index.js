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
		// Lazy loading for better performance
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

// Navigation guard for role-based access control
router.beforeEach((to, from, next) => {
	// Get store instance
	const store = useStore()
	
	// Check if route requires authentication
	if (to.meta.requiresAuth) {
		// Check if user is authenticated
		if (!store.getters.isAuthenticated) {
			// Redirect to login if not authenticated
			next('/')
			return
		}
		
		// Check if route has role restrictions
		if (to.meta.allowedRoles) {
			const userRoles = store.getters.userRoles
			const hasAccess = to.meta.allowedRoles.some(role => userRoles.includes(role))
			
			if (!hasAccess) {
				// Redirect to home if user doesn't have required role
				next('/home')
				return
			}
		}
	}
	
	// Allow navigation
	next()
})

export default router
