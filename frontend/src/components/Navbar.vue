<template>
	<nav class="navbar">
		<router-link to="/home" class="nav-link">Home</router-link>
		<router-link
			v-if="store.getters.hasAnyRole(['Editor', 'Admin'])"
			to="/editor"
			class="nav-link"
		>
			Editor
		</router-link>
		<router-link v-if="store.getters.hasRole('Admin')" to="/admin" class="nav-link">
			Admin
		</router-link>
	</nav>
</template>

<script setup>
import { useStore } from "vuex"
const store = useStore()
</script>

<style scoped>
.navbar {
	display: flex;
	justify-content: center;
	gap: 1rem;
	flex-wrap: wrap;
	width: 100%;
	max-width: 400px;
	margin: 0 auto;
	padding: 1rem;
}

.nav-link {
	color: #2c3e50;
	text-decoration: none;
	padding: 0.25rem 0.5rem;
	border-radius: 4px;
}

.nav-link:hover {
	background-color: #f0f0f0;
}

.nav-link.router-link-active {
	font-weight: bold;
}
</style>
