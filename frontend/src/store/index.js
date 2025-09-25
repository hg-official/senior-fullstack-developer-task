import { createStore } from "vuex";

export default createStore({
  state: {
    user: null, // { username, roles, status }
  },
  getters: {
    isAdmin: (state) => state.user?.roles?.includes("admin"),
    isEditor: (state) =>
      state.user?.roles?.includes("editor") ||
      state.user?.roles?.includes("admin"),
    isRegular: (state) => state.user?.roles?.includes("regular"),
    isEnabled: (state) => state.user?.status === "Enabled",
    isDeleted: (state) => state.user?.status === "Deleted",
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user;
    },
    CLEAR_USER(state) {
      state.user = null;
    },
  },
  actions: {
    login({ commit }, user) {
      commit("SET_USER", user);
    },
    logout({ commit }) {
      commit("CLEAR_USER");
    },
  },
  modules: {
    // You can still add more modules later
  },
});
