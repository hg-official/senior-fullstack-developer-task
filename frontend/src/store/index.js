import { createStore } from 'vuex';
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

const AUTH_TOKEN_KEY = 'hyperguest.token';
const TOKEN_HEADER = 'token';

const storage =
  typeof globalThis !== 'undefined' && 'localStorage' in globalThis
    ? globalThis.localStorage
    : null;

const setAuthHeader = (token) => {
  if (token) {
    api.defaults.headers.common[TOKEN_HEADER] = token;
    return;
  }

  delete api.defaults.headers.common[TOKEN_HEADER];
};

const normalizeUser = (user) => {
  if (!user) {
    return null;
  }

  return {
    ...user,
    roles: Array.isArray(user.roles) ? user.roles : [],
  };
};

let sessionPromise = null;

export default createStore({
  state: {
    user: null,
    token: null,
    loading: false,
    error: null,
    sessionReady: false,
  },
  getters: {
    isAuthenticated: (state) => Boolean(state.user && state.token),
    username: (state) => state.user?.username ?? '',
    roles: (state) => state.user?.roles ?? [],
    status: (state) => state.user?.status ?? null,
    isAdmin: (state, getters) => getters.roles.includes('admin'),
    isEditor: (state, getters) => getters.roles.includes('editor'),
    hasAnyRole: (state, getters) => (roles) => roles.some((role) => getters.roles.includes(role)),
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
    },
    setToken(state, token) {
      state.token = token;
    },
    setLoading(state, value) {
      state.loading = value;
    },
    setError(state, error) {
      state.error = error;
    },
    setSessionReady(state, value) {
      state.sessionReady = value;
    },
  },
  actions: {
    async login({ commit }, username) {
      const trimmed = username.trim();
      if (!trimmed) {
        commit('setError', 'Username is required.');
        return false;
      }

      commit('setLoading', true);
      commit('setError', null);

      try {
        const response = await api.post(`/users/login/${encodeURIComponent(trimmed)}`);
        const user = normalizeUser(response.data);
        const token = user?.username ?? trimmed;

        commit('setUser', user);
        commit('setToken', token);
        commit('setSessionReady', true);
        setAuthHeader(token);
        storage?.setItem(AUTH_TOKEN_KEY, token);
        return true;
      } catch (error) {
        commit('setError', error.response?.data?.message || 'Login failed. Please try again.');
        return false;
      } finally {
        commit('setLoading', false);
      }
    },
    async fetchCurrentUser({ commit }) {
      const response = await api.get('/');
      const user = normalizeUser(response.data);
      commit('setUser', user);
      return user;
    },
    async initSession({ state, commit, dispatch }) {
      if (state.sessionReady) {
        return;
      }

      if (sessionPromise) {
        return sessionPromise;
      }

      sessionPromise = (async () => {
        commit('setSessionReady', true);
        const token = storage?.getItem(AUTH_TOKEN_KEY);

        if (!token) {
          return;
        }

        commit('setToken', token);
        setAuthHeader(token);

        try {
          await dispatch('fetchCurrentUser');
        } catch {
          dispatch('logout');
        }
      })();

      try {
        await sessionPromise;
      } finally {
        sessionPromise = null;
      }
    },
    logout({ commit }) {
      commit('setUser', null);
      commit('setToken', null);
      commit('setError', null);
      setAuthHeader(null);
      storage?.removeItem(AUTH_TOKEN_KEY);
    },
  },
});
