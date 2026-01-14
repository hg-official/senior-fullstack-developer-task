<template>
  <div>
    <h1>Admins Page</h1>
    <p>Welcome {{ store.state.user.username }}</p>
  </div>
</template>

<script setup>
import store from '../store';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const isAdmin = computed(() => store.getters.isAdmin);
if (!isAdmin.value) {
  router.push('/home');
}
</script>
