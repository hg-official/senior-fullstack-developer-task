import { createStore } from "vuex"
import axios from "axios"

export default createStore({
	state: {
		user: null,
	},
	getters: {
		isAuthenticated: (state) => !!state.user,
		userRoles: (state) => state.user?.roles || [],
		userStatus: (state) => state.user?.status,
		username: (state) => state.user?.username || '',
	},
	mutations: {
		setUser(state, user) {
			state.user = user
		},
		logout(state) {
			state.user = null
		},
	},
	actions: {
		async login({ commit }, username) {
			const response = await axios.post(`/api/users/login/${username}`)
			commit('setUser', response.data)
			return response.data
		},
		logout({ commit }) {
			commit('logout')
		},
	},
	modules: {
		// Define your modules here
	},
})