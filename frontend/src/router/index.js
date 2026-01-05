import { createRouter, createWebHistory, useRouter } from "vue-router"
import Login from "../views/Login.vue"

import { ref } from "vue"
const routes = [
	{
		path: "/",
		name: "Login",
		component: Login,
	},
	{
		path: "/home",
		name: "Home",
		// Lazy loading for better performance
		component: () => import("../views/Home.vue"),
	},
	{
		path: "/admin",
		name: "Admin",

		component: () => import("../views/AdminView.vue"),
	},
	{
		path: "/editor",
		name: "Editor",

		component: () => import("../views/EditorView.vue"),
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})
router.beforeEach((to, from, next) => {
	const roles = to.query.roles ? to.query.roles.toString().split(",") : []
	if (to.name === "Home" && roles.length === 0) {
		next({ name: "Login" })
	}
	if (to.name === "Admin" && !roles.includes("admin")) {
		next({ name: "Login" })
	} else if (to.name === "Editor" && !roles.includes("editor")) {
		// next({ name: "Login" })
		next();
	} else {
		next()
	}
})

export default router
