<template>
	<nav class="navbar">
		<router-link to="/home" class="hover:text-gray-300">Home</router-link>
		<router-link to="/admin" v-if="canSeeAdmin" class="hover:text-gray-300">Admin</router-link>
		<router-link to="/editor" v-if="canSeeEditor" class="hover:text-gray-300">Editor</router-link>
	</nav>
</template>

<script setup>
import { computed } from "vue"
import { useStore } from "vuex"

const store = useStore()

const canSeeAdmin = computed(() => store.getters.hasAnyRole(["admin"]))
const canSeeEditor = computed(() => store.getters.hasAnyRole(["editor", "admin"]))
</script>

<style scoped>
.navbar {
	display: flex;
	justify-content: center;
	gap: 20px;
	width: 250px;
	margin: 0 auto;
}

.navbar a {
	padding: 6px 10px;
	border-radius: 4px;
	text-decoration: none;
	color: #2c3e50;
}

.navbar a:not(.router-link-exact-active):hover {
	background-color: #e5e7eb;
}

.navbar a.router-link-exact-active {
	background-color: #2563eb;
	color: #ffffff;
}
</style>
