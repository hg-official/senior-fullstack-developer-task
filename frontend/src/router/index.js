import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import store from "../store";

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
        // Accessible to all authenticated users
        meta: { requiresAuth: true },
    },
    {
        path: "/admin",
        name: "Admin",
        component: () => import("../views/AdminView.vue"),
        // Admin-only route.
        meta: { requiresAuth: true, roles: ["Admin"] },
    },
    {
        path: "/editor",
        name: "Editor",
        component: () => import("../views/EditorView.vue"),
        // Editor route: accessible to Editor and Admin.
        meta: { requiresAuth: true, roles: ["Editor", "Admin"] },
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Used AI for this didn't know how to implement router by roles in vue
router.beforeEach((to, from, next) => {
    const user = store.state.user;

    // must be logged in
    if (to.meta.requiresAuth && !user) {
        return next({ name: "Login" });
    }

    const requiredRoles = to.meta.roles || [];
    if (requiredRoles.length > 0) {
        const userRoles = user?.role || [];
        const allowed = requiredRoles.some((r) => userRoles.includes(r));
        if (!allowed) {
            return next({ name: "Home" });
        }
    }

    next();
});

export default router;
