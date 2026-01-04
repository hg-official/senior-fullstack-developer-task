import { createStore } from "vuex"
import { loginUser } from "../api/users"

export default createStore({
  state: {
    user: null,
    isAuthenticated: false,
    loading: false,
  },

  getters: {
    username: state => state.user?.username || "",
    roles: state => state.user?.roles || [],
    isLoading: state => state.loading
  },

  mutations: {
    SET_USER(state, user) {
      state.user = user
      state.isAuthenticated = user && user.status === "ENABLED"
    },
    CLEAR_USER(state) {
      state.user = null
      state.isAuthenticated = false
    },
    SET_LOADING(state, value) {
      state.loading = value
    },
  },

  actions: {
    async login({ dispatch, commit }, username) {
      commit("SET_LOADING", true)
      try {
        const res = await loginUser(username)
        commit("SET_USER", res.data)
      }
      catch (error) {
        console.error("Login failed:", error)
      }
      finally {
        commit("SET_LOADING", false)
      }
    },

    logout({ commit }) {
      commit("CLEAR_USER")
    },
  },
})
