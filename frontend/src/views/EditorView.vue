<template>
  <div class="page">
    <section class="panel">
      <div class="page-header">
        <h1 class="page-title">Editor Studio</h1>
        <p class="page-subtitle">Welcome, {{ username }}. You can edit content.</p>
      </div>
      <div class="info-grid">
        <div class="info-card">
          <p class="info-label">Workspace</p>
          <p class="info-value">Review and refine published content.</p>
        </div>
        <div class="info-card">
          <p class="info-label">Access</p>
          <p class="info-value">Editor and Home routes enabled.</p>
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
