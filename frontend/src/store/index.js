import { createStore } from "vuex";

export default createStore({
  state: {
    user: null,
  },
  getters: {
    hasRole: (state) => (role) => state.user?.roles?.includes(role) || false,
    getUsername: (state) => {
      return state.user?.username || null;
    },
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
    },
    removeUser(state) {
      state.user = null;
    },
  },
  actions: {
    // Define your actions here
  },
  modules: {
    // Define your modules here
  },
});
