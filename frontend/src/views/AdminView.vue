<script setup>
import { ref } from "vue"
import { useStore } from "vuex";

const store = useStore();
const username = ref(store.state.userName)
</script>

<template>
	<div>
		<h1>Admins Page</h1>
		<p>Welcome  {{ username }}!</p>
	</div>
</template>
