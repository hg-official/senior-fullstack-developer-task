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
	justify-content: space-between;
	width: 250px;
	margin: 0 auto;
}
</style>
