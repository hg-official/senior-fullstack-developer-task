import axios from 'axios';
import { createStore } from 'vuex';

export default createStore({
	state: {
		user: JSON.parse(localStorage.getItem('user')) || null,
	},
	getters: {
		isAuthenticated: (state) => !!state.user,
		hasRole: (state) => (role) => {
			return state.user?.roles?.includes(role) || false;
		},
		isAdmin: (state) => state.user?.roles?.includes('Admin') || false,
		isEditor: (state) => state.user?.roles?.includes('Editor') || false,
	},
	mutations: {
		SET_USER(state, user) {
			state.user = user;
			localStorage.setItem('user', JSON.stringify(user));
		},
		LOG_OUT(state) {
			state.user = null;
			localStorage.removeItem('user');
		},
	},
	actions: {
		async login({ commit }, username) {
			console.log('Attempting login for user:', username);
			try {
				const response = await axios.post(`/api/users/login/${username}`);
				const user = response.data;

				commit('SET_USER', user);

				axios.defaults.headers.common['token'] = username;

				return user;
			} catch (err) {
				console.log(err, ' login failed');
				throw err;
			}
		},
	},
	modules: {
		// Define your modules here
	},
});
