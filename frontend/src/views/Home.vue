<template>
  <div class="page">
    <section class="panel">
      <div class="page-header">
        <h1 class="page-title">Home</h1>
        <p class="page-subtitle">Welcome, {{ username }}.</p>
      </div>
      <div class="info-grid">
        <div class="info-card">
          <p class="info-label">Active roles</p>
          <p class="info-value">{{ rolesLabel }}</p>
        </div>
        <div class="info-card">
          <p class="info-label">Account status</p>
          <p class="info-value">{{ statusLabel }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();

const username = computed(() => store.getters.username);
const rolesLabel = computed(() => {
  const roles = store.getters.roles;
  if (!roles.length) {
    return 'No roles assigned';
  }

  return roles.map((role) => role.charAt(0).toUpperCase() + role.slice(1)).join(', ');
});
const statusLabel = computed(() => store.getters.status ?? 'Unknown');
</script>
