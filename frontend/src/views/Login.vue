<template>
	<div class="login">
		<h1>Login</h1>
		<div class="form">
			<input v-model="username" placeholder="Enter username" />
			<button :disabled="loading || !username" @click="doLogin">Login</button>
		</div>
		<p v-if="error" class="error">{{ error }}</p>
	</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const username = ref('')
const store = useStore()
const router = useRouter()
const loading = computed(() => store.state.loading)
const error = computed(() => store.state.error)

const doLogin = async () => {
  try {
    await store.dispatch('login', username.value.trim())
    router.push({ name: 'Home' })
  } catch (e) {
    // handled in store
  }
}
</script>

<style scoped>
.login { max-width: 420px; margin: 3rem auto; }
.form { display: flex; gap: 0.5rem; }
input { flex: 1; padding: 0.5rem; border: 1px solid #ccc; border-radius: 6px; }
button { padding: 0.5rem 1rem; border: none; border-radius: 6px; cursor: pointer; }
.error { color: #dc3545; margin-top: 1rem; }
</style>
