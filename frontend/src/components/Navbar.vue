<template>
	<v-app-bar flat>
		<nav class="navbar">
			<div class="d-flex">
				<img :src="HyperGuestLogo" alt="HyperGuest Logo" class="mr-8"/>
				<router-link to="/home" class="nav-item">Home</router-link>
				<router-link to="/admin" class="nav-item">Admin</router-link>
				<router-link to="/editor" class="nav-item">Editor</router-link>
			</div>
			<router-link to="/" class="nav-item">Log in</router-link>
		</nav>
	</v-app-bar>
	
</template>

<script setup>
	import HyperGuestLogo from "../assets/HyperGuestLogo.svg"
</script>

<style scoped>
.navbar {
	display: flex;
	justify-content: space-between;
	width: 100%;
	padding-left: 24px;
	padding-right: 24px;
	align-items: center;
}

.nav-item{
	color: black;
    border-radius: 100px;
    padding: 4px 12px;
    font-size: 16px;
}

.nav-item:hover {
  background-color: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-black-on-background));
}

</style>
