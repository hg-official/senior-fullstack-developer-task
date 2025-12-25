<template>
	<nav class="navbar">
		<router-link to="/home" class="nav-link">Home</router-link>
		<router-link v-if="isEditor" to="/editor" class="nav-link">Editor</router-link>
		<router-link v-if="isAdmin" to="/admin" class="nav-link">Admin</router-link>
	</nav>
</template>

<script setup>
import { computed } from "vue"
import { useStore } from "vuex"

const store = useStore()
const isAdmin = computed(() => store.getters.isAdmin)
const isEditor = computed(() => store.getters.isEditor)
</script>

<style scoped>
.navbar {
	display: flex;
	justify-content: center;
	gap: 2rem;
	padding: 1rem;
	background-color: #2c3e50;
}

.nav-link {
	color: white;
	text-decoration: none;
	padding: 0.5rem 1rem;
	border-radius: 4px;
	transition: background-color 0.2s;
}

.nav-link:hover {
	background-color: #34495e;
}

.nav-link.router-link-active {
	background-color: #42b983;
}
</style>
