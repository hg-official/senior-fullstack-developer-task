import { createStore } from "vuex"
import axios from "axios"

export default createStore({
	state: {
		user: null,
		isAuthenticated: false,
		loading: false,
		error: null
	},
	
	getters: {
		currentUser: (state) => state.user,
		
		isAuthenticated: (state) => state.isAuthenticated,
		
		userRoles: (state) => state.user?.roles || [],
		
		isAdmin: (state) => {
			return state.user?.roles?.includes('admin_user') || false
		},
		
		isEditor: (state) => {
			return state.user?.roles?.includes('editor_user') || false
		},
		
		isLoading: (state) => state.loading,
		
		getError: (state) => state.error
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
		
		CLEAR_ERROR(state) {
			state.error = null
		},
		
		LOGOUT(state) {
			state.user = null
			state.isAuthenticated = false
			state.error = null
		}
	},
	
	actions: {
		async login({ commit }, username) {
			try {
				commit('SET_LOADING', true)
				commit('CLEAR_ERROR')
				
				const response = await axios.post(`/users/login/${username}`)
				
				commit('SET_USER', response.data)
				return response.data
			} catch (error) {
				const errorMessage = error.response?.data?.message || 'Login failed. Please try again.'
				commit('SET_ERROR', errorMessage)
				throw error
			} finally {
				commit('SET_LOADING', false)
			}
		},
		
		logout({ commit }) {
			commit('LOGOUT')
		},
		
		clearError({ commit }) {
			commit('CLEAR_ERROR')
		}
	},
	
	modules: {
		// Define your modules here
	},
})
