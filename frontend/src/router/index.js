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
		// Lazy loading for better performance
		component: () => import("../views/Home.vue"),
	},
	{
		path: "/admin",
		name: "Admin",
		component: () => import("../views/AdminView.vue"),
		    meta: { pageRoles: ['Admin'] }

	},
	{
		path: "/editor",
		name: "Editor",
		component: () => import("../views/EditorView.vue"),
		    meta: { pageRoles: ['Admin', 'Editor'] }

	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})


router.beforeEach((to, _from, next) => {
  const userRoles = store.getters.userRoles;

  if (to.meta.pageRoles) {
    const hasAccess = to.meta.pageRoles.some(role => userRoles.includes(role));
    
    if (!hasAccess) {
      return next({ name: 'Home' });
    }
  }
  next();
});

export default router
