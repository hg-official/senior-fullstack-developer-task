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
		// Get current user
		currentUser: (state) => state.user,
		
		// Check if user is authenticated
		isAuthenticated: (state) => state.isAuthenticated,
		
		// Get user roles
		userRoles: (state) => state.user?.roles || [],
		
		// Check if user has specific role
		hasRole: (state) => (role) => {
			return state.user?.roles?.includes(role) || false
		},
		
		// Check if user has any of the specified roles
		hasAnyRole: (state) => (roles) => {
			return state.user?.roles?.some(role => roles.includes(role)) || false
		},
		
		// Check if user is admin
		isAdmin: (state) => {
			return state.user?.roles?.includes('admin_user') || false
		},
		
		// Check if user is editor
		isEditor: (state) => {
			return state.user?.roles?.includes('editor_user') || false
		},
		
		// Check if user is regular user
		isRegular: (state) => {
			return state.user?.roles?.includes('regular_user') || false
		},
		
		// Get loading state
		isLoading: (state) => state.loading,
		
		// Get error state
		getError: (state) => state.error
	},
	
	mutations: {
		// Set user data
		SET_USER(state, user) {
			state.user = user
			state.isAuthenticated = !!user
		},
		
		// Set loading state
		SET_LOADING(state, loading) {
			state.loading = loading
		},
		
		// Set error
		SET_ERROR(state, error) {
			state.error = error
		},
		
		// Clear error
		CLEAR_ERROR(state) {
			state.error = null
		},
		
		// Logout user
		LOGOUT(state) {
			state.user = null
			state.isAuthenticated = false
			state.error = null
		}
	},
	
	actions: {
		// Login user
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
		
		// Logout user
		logout({ commit }) {
			commit('LOGOUT')
		},
		
		// Clear error
		clearError({ commit }) {
			commit('CLEAR_ERROR')
		}
	},
	
	modules: {
		// Define your modules here
	},
})
