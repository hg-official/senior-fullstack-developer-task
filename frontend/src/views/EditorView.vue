<script setup>
import { computed } from "vue"
import { useStore } from "vuex"

const store = useStore()
const username = computed(() => store.state.auth.user?.username || "")

console.log("username", username.value)
</script>



<template>
	<div>
		<h1>Editors Page</h1>
		<p>Welcome {{ username }}</p>
	</div>
</template>
