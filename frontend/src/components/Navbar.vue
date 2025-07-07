<template>
	<Menubar :model="menuItems" class="navbar-menubar">
		<template #start>
			<span class="navbar-brand">HyperGuest</span>
		</template>
		<template #end>
			<Button 
				v-if="isAuthenticated" 
				@click="handleLogout" 
				label="Logout" 
				icon="pi pi-sign-out" 
				class="p-button-text p-button-danger"
			/>
		</template>
	</Menubar>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import Menubar from 'primevue/menubar'
import Button from 'primevue/button'

const router = useRouter()
const store = useStore()

const isAuthenticated = computed(() => store.getters.isAuthenticated)
const isAdmin = computed(() => store.getters.isAdmin)
const isEditor = computed(() => store.getters.isEditor)

const menuItems = computed(() => {
	if (!isAuthenticated.value) {
		return [
			{
				label: 'Login',
				icon: 'pi pi-sign-in',
				command: () => router.push('/')
			}
		]
	}

	const items = [
		{
			label: 'Home',
			icon: 'pi pi-home',
			command: () => router.push('/home')
		}
	]

	if (isEditor.value || isAdmin.value) {
		items.push({
			label: 'Editor',
			icon: 'pi pi-pencil',
			command: () => router.push('/editor')
		})
	}

	if (isAdmin.value) {
		items.push({
			label: 'Admin',
			icon: 'pi pi-cog',
			command: () => router.push('/admin')
		})
	}

	return items
})

const handleLogout = () => {
	store.dispatch('logout')
	router.push('/')
}
</script>

<style scoped>
.navbar-menubar {
	border-radius: 0;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.navbar-brand {
	font-size: 1.2rem;
	font-weight: bold;
	color: #495057;
}
</style>
