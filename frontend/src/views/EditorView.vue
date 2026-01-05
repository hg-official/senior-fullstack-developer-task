<script setup>
import { ref } from "vue"
import { useStore } from "vuex";

const store = useStore();
const username = ref(store.state.userName)
</script>

<template>
	<div>
		<h1>Editors Page</h1>
		<p>Welcome  {{ username }}!</p>
	</div>
</template>
