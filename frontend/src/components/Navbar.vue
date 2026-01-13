<template>
  <div v-if="user" class="user-details">
          <h1>HyperGuest App</h1>
          <p>Welcome, {{ user.username }}</p>
  </div>
	<nav class="navbar">
		<router-link v-if="!user" to="/" class="hover:text-gray-300">Login</router-link>
		<router-link to="/home" class="hover:text-gray-300">Home</router-link>
		<router-link v-if="isAdmin" to="/admin" class="hover:text-gray-300">Admin</router-link>
		<router-link v-if="isEditor || isAdmin" to="/editor" class="hover:text-gray-300">Editor</router-link>
	</nav>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();

const user = computed(() => store.state.user);
const isAdmin = computed(() => store.getters.isAdmin);
const isEditor = computed(() => store.getters.isEditor);

</script>

<style scoped>
.navbar {
	display: flex;
	justify-content: space-between;
  border: 1px solid #ccc;
  padding: 1rem;
	width: 250px;
	margin: 0 auto;
}
</style>
