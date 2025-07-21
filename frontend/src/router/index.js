import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Home from "../views/Home.vue";
import AdminView from "../views/AdminView.vue";
import EditorView from "../views/EditorView.vue";
import { UserRole } from "../shared/enums";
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
    component: () => Home,
    meta: { roles: [UserRole.REGULAR, UserRole.EDITOR, UserRole.ADMIN] },
  },
  {
    path: "/admin",
    name: "Admin",
    component: () => AdminView,
    meta: { roles: [UserRole.ADMIN] },
  },
  {
    path: "/editor",
    name: "Editor",
    component: () => EditorView,
    meta: { roles: [UserRole.EDITOR, UserRole.ADMIN] },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});
//this code will check if user is logged in and has the correct role to access the page
router.beforeEach((to, from, next) => {
  const user = store.state.auth.user;
  const allowedRoles = to.meta.roles;

  //if no role is needed
  if (!allowedRoles) {
    return next();
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return next("/");
  }

  next(); 
});

export default router;
