import { createStore } from 'vuex'
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
})

export default createStore({
  state: {
    user: null,
    error: null,
    loading: false,
  },
  getters: {
    isLoggedIn: (s) => !!s.user,
    username:   (s) => s.user?.username || '',
    roles:      (s) => s.user?.roles || [],
    status:     (s) => s.user?.status || 'Enabled',
    hasRole:    (s) => (role) => (s.user?.roles || []).includes(role),
  },
  mutations: {
    SET_USER(state, user) { state.user = user },
    SET_ERROR(state, err) { state.error = err },
    SET_LOADING(state, v) { state.loading = v },
  },
  actions: {
    async login({ commit }, username) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const { data } = await api.post(`/users/login/${encodeURIComponent(username)}`)
        commit('SET_USER', data)
        return data
      } catch (err) {
        const msg = err?.response?.data?.message || 'Login failed'
        commit('SET_ERROR', msg)
        commit('SET_USER', null)
        throw err
      } finally {
        commit('SET_LOADING', false)
      }
    },
    logout({ commit }) { commit('SET_USER', null) },
  },
  modules: {},
})
