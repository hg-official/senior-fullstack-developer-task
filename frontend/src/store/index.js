import { createStore } from "vuex"
import axios from "axios"

export default createStore({
	state: {
		user: null,
		error: null,
	},
	getters: {
		isLoggedIn: (state) => Boolean(state.user),
		username: (state) => state.user?.username || "",
		roles: (state) => state.user?.roles || [],
		hasAnyRole: (state) => (allowedRoles = []) => {
			const userRoles = state.user?.roles || []
			return allowedRoles.some((role) => userRoles.includes(role))
		},
	},
	mutations: {
		setError(state, value) {
			state.error = value
		},
		setUser(state, user) {
			state.user = user
		},
		clearUser(state) {
			state.user = null
		},
	},
	actions: {
		async login({ commit }, username) {
			try {
				commit("setError", null)

				const response = await axios.post(`/api/users/login/${encodeURIComponent(username)}`)
				const user = response.data

				commit("setUser", user)
				return user
			} catch (err) {
				const message =
					err?.response?.data?.message || "Login failed. Please try again."
				commit("setError", message)
				throw err
			}
		},

		logout({ commit }) {
			commit("clearUser")
			commit("setError", null)
		},
	},
	modules: {},
})
