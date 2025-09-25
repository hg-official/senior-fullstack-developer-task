<template>
  <nav class="navbar">
    <router-link to="/" class="hover:text-gray-300">Login</router-link>
    <router-link to="/home" class="hover:text-gray-300">Home</router-link>
    <router-link to="/admin" class="hover:text-gray-300" v-if="isAdmin"
      >Admin</router-link
    >
    <router-link to="/editor" class="hover:text-gray-300" v-if="isEditorOrAdmin"
      >Editor</router-link
    >
  </nav>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();

const roles = computed(() => store.state.user?.roles || []);

const isAdmin = computed(() => roles.value.includes("admin"));
const isEditorOrAdmin = computed(
  () => roles.value.includes("editor") || roles.value.includes("admin")
);
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  width: 250px;
  margin: 0 auto;
}
</style>
