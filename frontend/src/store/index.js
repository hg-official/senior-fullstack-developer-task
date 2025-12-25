import { createStore } from "vuex"
import axios from "axios"

export default createStore({
	state: {
		user: null,
		isAuthenticated: false,
	},
	getters: {
		user: (state) => state.user,
		isAuthenticated: (state) => state.isAuthenticated,
		username: (state) => state.user?.username || "",
		roles: (state) => state.user?.roles || [],
		hasRole: (state) => (role) => {
			return state.user?.roles?.includes(role) || false
		},
		isAdmin: (state) => state.user?.roles?.includes("Admin") || false,
		isEditor: (state) =>
			state.user?.roles?.includes("Editor") ||
			state.user?.roles?.includes("Admin") ||
			false,
	},
	mutations: {
		SET_USER(state, user) {
			state.user = user
			state.isAuthenticated = !!user
		},
		CLEAR_USER(state) {
			state.user = null
			state.isAuthenticated = false
		},
	},
	actions: {
		async login({ commit }, username) {
			const response = await axios.post(`/api/users/login/${username}`)
			commit("SET_USER", response.data)
			return response.data
		},
		logout({ commit }) {
			commit("CLEAR_USER")
		},
	},
	modules: {},
})
