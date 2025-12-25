import { createRouter, createWebHistory } from "vue-router"
import Login from "../views/Login.vue"
import store from "../store"

const routes = [
	{
		path: "/",
		name: "Login",
		component: Login,
	},
	{
		path: "/home",
		name: "Home",
		component: () => import("../views/Home.vue"),
		meta: { requiresAuth: true, roles: ["User", "Editor", "Admin"] },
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

// Role-based route guard
router.beforeEach((to, from, next) => {
	const requiresAuth = to.meta.requiresAuth
	const requiredRoles = to.meta.roles

	if (requiresAuth) {
		if (!store.getters.isAuthenticated) {
			// Not authenticated, redirect to login
			next({ name: "Login" })
			return
		}

		if (requiredRoles && requiredRoles.length > 0) {
			// Check if user has at least one of the required roles
			const userRoles = store.getters.roles
			const hasRequiredRole = requiredRoles.some((role) =>
				userRoles.includes(role)
			)

			if (!hasRequiredRole) {
				// User doesn't have required role, redirect to home
				next({ name: "Home" })
				return
			}
		}
	}

	next()
})

export default router
