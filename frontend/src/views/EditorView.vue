<template>
	<div class="editor">
		<nav class="navigation">
			<h1>Editor Page</h1>
			<div class="nav-links">
				<router-link to="/home" class="nav-link">Home</router-link>
				<router-link to="/editor" class="nav-link active">Editor</router-link>
				<router-link v-if="isAdmin" to="/admin" class="nav-link">Admin</router-link>
				<button @click="handleLogout" class="logout-btn">Logout</button>
			</div>
		</nav>
		
		<div class="content">
			<h2>Welcome {{ username }}!</h2>
			<p>You have editor privileges.</p>
			
			<div class="editor-panel">
				<h3>Editor Tools</h3>
				<div class="tool-grid">
					<div class="tool-card">
						<h4>Content Editor</h4>
						<p>Create and edit content for the platform.</p>
						<button class="tool-btn">Open Editor</button>
					</div>
					<div class="tool-card">
						<h4>Media Manager</h4>
						<p>Upload and manage media files.</p>
						<button class="tool-btn">Manage Media</button>
					</div>
					<div class="tool-card">
						<h4>Draft Manager</h4>
						<p>Review and publish draft content.</p>
						<button class="tool-btn">View Drafts</button>
					</div>
				</div>
			</div>
			
			<div class="user-info">
				<h3>Your Information:</h3>
				<ul>
					<li><strong>Username:</strong> {{ username }}</li>
					<li><strong>Roles:</strong> {{ userRoles.join(', ') }}</li>
					<li><strong>Status:</strong> {{ userStatus }}</li>
					<li><strong>Access Level:</strong> Editor</li>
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

const handleLogout = () => {
	store.dispatch('logout')
	router.push('/')
}
</script>

<style scoped>
.editor {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.navigation {
	background-color: #17a2b8;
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
	max-width: 1200px;
	margin: 0 auto;
}

.content h2 {
	color: #333;
	margin-bottom: 1rem;
}

.editor-panel {
	background-color: white;
	padding: 2rem;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	margin: 2rem 0;
}

.editor-panel h3 {
	color: #17a2b8;
	margin-bottom: 1.5rem;
}

.tool-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
	gap: 1.5rem;
}

.tool-card {
	border: 1px solid #e9ecef;
	border-radius: 8px;
	padding: 1.5rem;
	text-align: center;
}

.tool-card h4 {
	color: #17a2b8;
	margin-bottom: 0.5rem;
}

.tool-card p {
	color: #6c757d;
	margin-bottom: 1rem;
}

.tool-btn {
	background-color: #17a2b8;
	color: white;
	border: none;
	padding: 0.5rem 1rem;
	border-radius: 4px;
	cursor: pointer;
}

.tool-btn:hover {
	background-color: #138496;
}

.user-info {
	background-color: white;
	padding: 1.5rem;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-info h3 {
	color: #17a2b8;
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
