<template>
	<div class="page">
		<h1>Editors Page</h1>
		<p>Welcome {{ username }}!</p>
	</div>
</template>

<script setup>
import { useUsername } from "../composables/useUsername"
const username = useUsername()
</script>

<style scoped>
.page {
	padding: 2rem;
	text-align: center;
}
</style>
