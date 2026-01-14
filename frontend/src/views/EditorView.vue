<template>
  <div>
    <h1>Editors Page</h1>
    <p>Welcome {{ store.state.user.username }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import store from '../store';
const router = useRouter();
const isAllowed = computed(
  () => store.getters.isAdmin || store.getters.isEditor
);
if (!isAllowed.value) {
  router.push('/home');
}
</script>
