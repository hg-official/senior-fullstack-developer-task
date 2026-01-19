import { createStore } from "vuex";
import axios from "axios";
import router from "../router";

export default createStore({
  state: {
    user: null
  },

  getters: {
    username: (state) => state.user?.username || "",
    userRoles: (state) => state.user?.roles || []
  },

  mutations: {
    SET_USER(state, user) {
      state.user = user;
    },
    CLEAR_USER(state) {
      state.user = null;
    }
  },

  actions: {
    async fetchUser({ commit }, username) {
		const { data } = await axios.post(`/api/users/login/${username}`);
        commit("SET_USER", data);
		router.push("/home");
    },

    logout({ commit }) {
      commit("CLEAR_USER");
    }
  }
});