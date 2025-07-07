<template>
	<div class="home">
		<nav class="navigation">
			<h1>Home Page</h1>
			<div class="nav-links">
				<router-link to="/home" class="nav-link active">Home</router-link>
				<router-link v-if="isEditor || isAdmin" to="/editor" class="nav-link">Editor</router-link>
				<router-link v-if="isAdmin" to="/admin" class="nav-link">Admin</router-link>
				<button @click="handleLogout" class="logout-btn">Logout</button>
			</div>
		</nav>
		
		<div class="content">
			<h2>Welcome {{ username }}!</h2>
			<p>You are logged in as a {{ userRole }} user.</p>
			<div class="user-info">
				<h3>Your Information:</h3>
				<ul>
					<li><strong>Username:</strong> {{ username }}</li>
					<li><strong>Roles:</strong> {{ userRoles.join(', ') }}</li>
					<li><strong>Status:</strong> {{ userStatus }}</li>
				</ul>
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed } from "vue"
import { useRouter } from "vue-router"
import { useStore } from "vuex"

const router = useRouter()
const store = useStore()

// Computed properties from Vuex
const user = computed(() => store.getters.currentUser)
const username = computed(() => user.value?.username || 'Guest')
const userRoles = computed(() => store.getters.userRoles)
const userStatus = computed(() => user.value?.status || 'Unknown')
const isAdmin = computed(() => store.getters.isAdmin)
const isEditor = computed(() => store.getters.isEditor)

// Determine user role for display
const userRole = computed(() => {
	if (isAdmin.value) return 'Admin'
	if (isEditor.value) return 'Editor'
	return 'Regular'
})

const handleLogout = () => {
	store.dispatch('logout')
	router.push('/')
}
</script>

<style scoped>
.home {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.navigation {
	background-color: #42b983;
	color: white;
	padding: 1rem 2rem;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.nav-links {
	display: flex;
	gap: 1rem;
	align-items: center;
}

.nav-link {
	color: white;
	text-decoration: none;
	padding: 0.5rem 1rem;
	border-radius: 4px;
	transition: background-color 0.3s;
}

.nav-link:hover {
	background-color: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
	background-color: rgba(255, 255, 255, 0.2);
}

.logout-btn {
	background-color: #dc3545;
	color: white;
	border: none;
	padding: 0.5rem 1rem;
	border-radius: 4px;
	cursor: pointer;
}

.logout-btn:hover {
	background-color: #c82333;
}

.content {
	padding: 2rem;
	max-width: 800px;
	margin: 0 auto;
}

.content h2 {
	color: #333;
	margin-bottom: 1rem;
}

.user-info {
	background-color: white;
	padding: 1.5rem;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	margin-top: 2rem;
}

.user-info h3 {
	color: #42b983;
	margin-bottom: 1rem;
}

.user-info ul {
	list-style: none;
	padding: 0;
}

.user-info li {
	padding: 0.5rem 0;
	border-bottom: 1px solid #eee;
}

.user-info li:last-child {
	border-bottom: none;
}
</style>
