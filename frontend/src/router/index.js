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
		meta: { roles: ["regular", "editor", "admin"] },
	},
	{
		path: "/admin",
		name: "Admin",
		component: () => import("../views/AdminView.vue"),
		meta: { roles: ["admin"] },
	},
	{
		path: "/editor",
		name: "Editor",
		component: () => import("../views/EditorView.vue"),
		meta: { roles: ["editor", "admin"] },
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

router.beforeEach((to) => {
	if (to.path === "/") return true

	if (!store.getters.isLoggedIn) {
		return { path: "/" }
	}

	const allowed = to.meta?.roles
	if (Array.isArray(allowed) && allowed.length > 0) {
		if (!store.getters.hasAnyRole(allowed)) {
			return { path: "/home" }
		}
	}

	return true
})

export default router
