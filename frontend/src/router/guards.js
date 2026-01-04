import store from "../store"

export function applyAuthGuards(router) {
  router.beforeEach((to, from, next) => {
    const isAuthenticated = store.state.isAuthenticated

    if (to.meta.requiresAuth && !isAuthenticated) {
      return next("/")
    }

    if (to.meta.roles) {
      const userRoles = store.getters.roles
      console.log("User Roles:", userRoles)
      const hasAccess = to.meta.roles.some(role =>
        userRoles.includes(role)
      )

      if (!hasAccess) {
        return next("/home")
      }
    }

    next()
  })
}
