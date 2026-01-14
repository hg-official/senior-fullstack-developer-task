<template>
  <div class="home">
    <h1>Home Page</h1>
    <p>Welcome {{ username }}!</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import store from '../store';
const username = computed(() => store.state.user.username);
</script>

<style scoped>
.home {
  padding: 2rem;
  text-align: center;
}
</style>
