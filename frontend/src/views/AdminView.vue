<template>
  <div>
    <h1>Admins Page</h1>
    <p>Welcome {{ username }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();

const username = computed(() => store.getters.getUsername);
</script>
