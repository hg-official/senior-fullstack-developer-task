import { createStore } from "vuex";
import axios from "axios";

export default createStore({
    state: {
        token: null,
        user: null,
    },
    getters: {
        isAuthenticated: (state) => !!state.user,
        username: (state) => state.user?.username || "",
        // Backend still returns role as an array (forgot to change to plural)
        roles: (state) => state.user?.role || [],
        status: (state) => state.user?.status || null,
        isAdmin: (state) => (state.user?.role || []).includes("Admin"),
        isEditor: (state) => (state.user?.role || []).includes("Editor"),
        isEnabled: (state) => state.user?.status === "Enabled",
    },
    mutations: {
        setAuth(state, { token, user }) {
            state.token = token;
            state.user = user;

            // Set default header for all future axios calls so we don't repeat it everywhere.
            axios.defaults.headers.common.token = token;
        },
        clearAuth(state) {
            state.token = null;
            state.user = null;

            delete axios.defaults.headers.common.token;
        },
    },
    actions: {
        async login({ commit }, username) {
            // Always start from a clean auth state.
            commit("clearAuth");

            const response = await axios.post(`/api/users/login/${username}`);
            const user = response.data;

            if (!user || user.status !== "Enabled") {
                commit("clearAuth");
                throw new Error("User is not enabled.");
            }

            commit("setAuth", { token: username, user });
            return user;
        },

        logout({ commit }) {
            commit("clearAuth");
        },

        // Maybe implement get user data request if needed
    },
    modules: {},
});
