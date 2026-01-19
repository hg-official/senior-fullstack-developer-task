<template>
  <div class="page login-page">
    <section class="panel login-panel">
      <p class="eyebrow">Secure Access 😅</p>
      <h1 class="page-title">HyperGuest Portal</h1>
      <p class="page-subtitle">Sign in with your assigned username to unlock your workspace.</p>
      <form class="form-stack" @submit.prevent="handleLogin">
        <label class="input-label" for="username"> Username </label>
        <input
          id="username"
          v-model="username"
          type="text"
          class="input"
          placeholder="Enter username"
          autocomplete="username"
        />
        <button class="btn primary" type="submit" :disabled="!canSubmit">
          <span v-if="loading">Signing in...</span>
          <span v-else>Login</span>
        </button>
      </form>
      <p v-if="error" class="form-error">{{ error }}</p>
    </section>

    <section class="panel login-side">
      <h2 class="panel-title">Role-based routes</h2>
      <p class="panel-text">Your role grants access to the Home, Editor, or Admin sections.</p>
      <div class="role-grid">
        <div class="role-card">
          <p class="role-title">Regular</p>
          <p class="role-desc">Home access</p>
        </div>
        <div class="role-card">
          <p class="role-title">Editor</p>
          <p class="role-desc">Home + Editor</p>
        </div>
        <div class="role-card">
          <p class="role-title">Admin</p>
          <p class="role-desc">Full access</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';

const store = useStore();
const router = useRouter();
const route = useRoute();

const username = ref('');

const loading = computed(() => store.state.loading);
const error = computed(() => store.state.error);
const canSubmit = computed(() => username.value.trim().length > 0 && !loading.value);

const handleLogin = async () => {
  const success = await store.dispatch('login', username.value);
  if (success) {
    const redirectTarget =
      typeof route.query.redirect === 'string' ? route.query.redirect : '/home';
    router.push(redirectTarget);
  }
};

watch(username, () => {
  if (store.state.error) {
    store.commit('setError', null);
  }
});
</script>
