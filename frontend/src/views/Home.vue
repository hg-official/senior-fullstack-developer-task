<template>
	<div class="home">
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
import { useStore } from "vuex"

const store = useStore()

const user = computed(() => store.getters.currentUser)
const username = computed(() => user.value?.username || 'Guest')
const userRoles = computed(() => store.getters.userRoles)
const userStatus = computed(() => user.value?.status || 'Unknown')
const isAdmin = computed(() => store.getters.isAdmin)
const isEditor = computed(() => store.getters.isEditor)

const userRole = computed(() => {
	if (isAdmin.value) return 'Admin'
	if (isEditor.value) return 'Editor'
	return 'Regular'
})
</script>

<style scoped>
.home {
	min-height: 100vh;
	background-color: #f5f5f5;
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
