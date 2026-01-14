import { createStore } from 'vuex';
import axios from 'axios';

export default createStore({
  state: {
    user: JSON.parse(localStorage.getItem('user')),
  },
  getters: {
    isAuthenticated: (state) => state.user !== null,
    isAdmin: (state) => state.user?.roles?.includes('Admin'),
    isEditor: (state) => state.user?.roles?.includes('Editor'),
  },
  mutations: {
    setUser: (state, user) => {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(user));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('user');
    },
  },
  actions: {
    login: async (context, username) => {
      try {
        const response = await axios.post(`/api/users/login/${username}`);
        context.commit('setUser', response.data);
        return response.data;
      } catch (error) {
        console.error('Login failed:', error);
        throw error;
      }
    },
    logout: (context) => {
      context.commit('logout');
    },
  },
  modules: {
    // Define your modules here
  },
});
