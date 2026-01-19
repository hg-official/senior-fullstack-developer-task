<template>
  <div class="page">
    <section class="panel">
      <div class="page-header">
        <h1 class="page-title">Admin Console</h1>
        <p class="page-subtitle">Welcome, {{ username }}. You have admin access.</p>
      </div>
      <div class="info-grid">
        <div class="info-card">
          <p class="info-label">Focus</p>
          <p class="info-value">Manage users and permissions.</p>
        </div>
        <div class="info-card">
          <p class="info-label">Visibility</p>
          <p class="info-value">Full access to restricted routes.</p>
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
</script>
