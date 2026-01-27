import { createStore } from "vuex"
import axios from "axios";

export default createStore({
	state: {
		// Define your state here
		user: null,
	},
	getters: {
		// Define your getters here
		isAuthenticated: state => !!state.user,
		username: state => state.user?.username || "",
		roles: state => state.user?.roles || [],
	},
	mutations: {
		// Define your mutations here
		SET_USER(state, user) {
			state.user = user
		},
		CLEAR_USER(state) {
			state.user = null
		},
	},
	actions: {
		async login({ commit }, username) {
			const { data } = await axios.post(`/api/users/login/${username}`)
			commit("SET_USER", data)
		},

		logout({ commit }) {
			commit("CLEAR_USER")
		},
	},
	modules: {
		// Define your modules here
	},
})
