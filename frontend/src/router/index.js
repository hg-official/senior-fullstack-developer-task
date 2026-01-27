import { createRouter, createWebHistory } from "vue-router"
import store from "../store"
import Login from "../views/Login.vue"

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
		meta: { roles: ["User", "Editor", "Admin"] },
	},
	{
		path: "/admin",
		name: "Admin",
		component: () => import("../views/AdminView.vue"),
		meta: { roles: ["Admin"] },
	},
	{
		path: "/editor",
		name: "Editor",
		component: () => import("../views/EditorView.vue"),
		meta: { roles: ["Editor", "Admin"] },
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

router.beforeEach((to, from, next) => {
	console.log(store.getters.isAuthenticated)
	// логин всегда доступен
	if (to.path === "/") {
		return next()
	}

	// если не залогинен — на логин
	if (!store.getters.isAuthenticated) {
		return next("/")
	}

	const allowedRoles = to.meta.roles
	if (!allowedRoles) {
		return next()
	}

	const hasAccess = store.getters.roles.some(r =>
	{
		console.log(allowedRoles, r)
		return allowedRoles.includes(r)
	}

	)

	if (!hasAccess) {
		return next("/home")
	}

	next()
})

export default router
