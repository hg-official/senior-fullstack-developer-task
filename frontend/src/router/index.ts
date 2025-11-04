import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import { RouteNames } from "./routeNames.enum";
import { useStore } from "vuex";
import { UserRoles } from "../enums/userRoles.enum";

const routes = [
  {
    path: "/",
    name: RouteNames.Login,
    component: Login,
  },
  {
    path: "/home",
    name: RouteNames.Home,
    // Lazy loading for better performance
    component: () => import("../views/Home.vue"),
  },
  {
    path: "/admin",
    name: RouteNames.Admin,
    component: () => import("../views/AdminView.vue"),
  },
  {
    path: "/editor",
    name: RouteNames.Editor,
    component: () => import("../views/EditorView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  if (to.name === RouteNames.Login) {
    next();
    return;
  }

  const store = useStore();
  const user = store.getters.getUser;

  if (!user || !user.username) {
    next({ name: RouteNames.Login });
    return;
  }

  if (to.name === RouteNames.Admin && !user.roles.includes(UserRoles.Admin)) {
    next({ name: RouteNames.Home });
    return;
  }

  if (
    to.name === RouteNames.Editor &&
    !user.roles.some((role: string) =>
      [UserRoles.Editor, UserRoles.Admin].includes(role as UserRoles)
    )
  ) {
    next({ name: RouteNames.Home });
    return;
  }

  next();
});

export default router;
