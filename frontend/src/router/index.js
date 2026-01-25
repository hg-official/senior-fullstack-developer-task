import { createRouter, createWebHistory } from "vue-router"
import Login from "../views/Login.vue"
import store from "../store"

const routes = [
	{
		path: "/",
		name: "Login",
		component: Login,
		meta: { requiresAuth: false },
	},
	{
		path: "/home",
		name: "Home",
		// Lazy loading for better performance
		component: () => import("../views/Home.vue"),
		meta: { requiresAuth: true, roles: [] }, // Accessible to all authenticated users
	},
	{
		path: "/admin",
		name: "Admin",
		component: () => import("../views/AdminView.vue"),
		meta: { requiresAuth: true, roles: ["Admin"] },
	},
	{
		path: "/editor",
		name: "Editor",
		component: () => import("../views/EditorView.vue"),
		meta: { requiresAuth: true, roles: ["Editor", "Admin"] },
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

// Navigation guard for role-based access control
router.beforeEach((to, from, next) => {
	const isAuthenticated = store.getters.isAuthenticated
	const requiresAuth = to.meta.requiresAuth

	// If route doesn't require auth, allow access
	if (!requiresAuth) {
		// Redirect to home if already authenticated and trying to access login
		if (to.name === "Login" && isAuthenticated) {
			return next({ name: "Home" })
		}
		return next()
	}

	// If route requires auth but user is not authenticated
	if (!isAuthenticated) {
		return next({ name: "Login" })
	}

	// Check role-based access
	const requiredRoles = to.meta.roles || []
	if (requiredRoles.length > 0) {
		const hasAccess = store.getters.hasAnyRole(requiredRoles)
		if (!hasAccess) {
			// Redirect to home if user doesn't have required role
			return next({ name: "Home" })
		}
	}

	// All checks passed, allow navigation
	next()
})

export default router
