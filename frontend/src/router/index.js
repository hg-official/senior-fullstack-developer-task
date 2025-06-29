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
	const user = store.state.user
	const roles = user?.roles || []
	const status = user?.status
	if ((to.name === 'Home' || to.name === 'Admin' || to.name === 'Editor') && (!user || status === 'Deleted')) {
		store.commit('logout')
		return next('/')
	}
	if (to.name === 'Admin' && !roles.includes('admin')) {
		return next('/home')
	}
	if (to.name === 'Editor' && !roles.some(r => r === 'editor' || r === 'admin')) {
		return next('/home')
	}
	next()
})

export default router
