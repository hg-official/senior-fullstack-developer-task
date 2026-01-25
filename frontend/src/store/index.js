import { createStore } from "vuex"
import axios from "axios"

export default createStore({
	state: {
		user: null,
		isAuthenticated: false,
		loading: false,
		error: null,
	},
	getters: {
		user: (state) => state.user,
		username: (state) => state.user?.username || "",
		userRoles: (state) => {
			if (!state.user?.roles) return []
			try {
				return JSON.parse(state.user.roles)
			} catch {
				return []
			}
		},
		hasRole: (state, getters) => (role) => getters.userRoles.includes(role),
		hasAnyRole: (state, getters) => (roles) =>
			roles.some((r) => getters.userRoles.includes(r)),
		isAuthenticated: (state) => state.isAuthenticated,
		loading: (state) => state.loading,
		error: (state) => state.error,
	},
	mutations: {
		SET_USER(state, user) {
			state.user = user
			state.isAuthenticated = !!user
		},
		SET_LOADING(state, loading) {
			state.loading = loading
		},
		SET_ERROR(state, error) {
			state.error = error
		},
		CLEAR_USER(state) {
			state.user = null
			state.isAuthenticated = false
			state.error = null
		},
	},
	actions: {
		async login({ commit }, username) {
			commit("SET_LOADING", true)
			commit("SET_ERROR", null)
			try {
				const { data } = await axios.post(`/api/users/login/${username}`)
				if (data) {
					commit("SET_USER", data)
					return { success: true, user: data }
				}
				commit("SET_ERROR", "Login failed. Please try again.")
				return { success: false }
			} catch (err) {
				const msg = err.response?.data?.message || "Login failed. Please try again."
				commit("SET_ERROR", msg)
				return { success: false, error: msg }
			} finally {
				commit("SET_LOADING", false)
			}
		},
		logout({ commit }) {
			commit("CLEAR_USER")
		},
	},
	modules: {},
})
