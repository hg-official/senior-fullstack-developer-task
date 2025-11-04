import { createStore } from "vuex";
import axios from "axios";
import { SET_USER, CLEAR_USER, SET_ERROR, LOGIN, LOGOUT } from "./types";
import { User, AppState } from "./interfaces";

export default createStore({
  state: (): AppState => ({
    errorMessage: null,
    user: null,
  }),
  getters: {
    getUser: (state: AppState) => state.user,
    getErrorMessage: (state: AppState) => state.errorMessage,
  },
  mutations: {
    [SET_USER]: (state: AppState, user: User) => {
      state.user = user;
    },
    [CLEAR_USER]: (state: AppState) => {
      state.user = null;
    },
    [SET_ERROR]: (state: AppState, error: string) => {
      state.errorMessage = error;
    },
  },
  actions: {
    [LOGIN]: async ({ commit }: any, username: string) => {
      try {
        const response = await axios.post(`/api/users/login/${username}`);
        commit(SET_USER, response.data);
      } catch (error: any) {
        const errorMessage = error?.response?.data?.message || "Login failed";
        commit(SET_ERROR, errorMessage);
      }
    },
    [LOGOUT]: ({ commit }: any) => {
      commit(CLEAR_USER);
    },
  },
  modules: {
    // Define your modules here
  },
});
