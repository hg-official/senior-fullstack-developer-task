<template>
    <nav v-if="isAuthenticated && isEnabled" class="navbar">
        <router-link to="/home" class="hover:text-gray-300">Home</router-link>
        <router-link v-if="isEditor || isAdmin" to="/editor" class="hover:text-gray-300"
            >Editor</router-link
        >
        <router-link v-if="isAdmin" to="/admin" class="hover:text-gray-300">Admin</router-link>
    </nav>
    <nav v-else>
        <router-link to="/" class="hover:text-gray-300">Login</router-link>
    </nav>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();
const isAuthenticated = computed(() => store.getters.isAuthenticated);
const isAdmin = computed(() => store.getters.isAdmin);
const isEditor = computed(() => store.getters.isEditor);
const isEnabled = computed(() => store.getters.isEnabled);
</script>

<style scoped>
.navbar {
    display: flex;
    justify-content: space-between;
    width: 250px;
    margin: 0 auto;
}
</style>
