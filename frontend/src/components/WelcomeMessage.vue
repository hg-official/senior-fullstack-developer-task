<template>
    <p>Welcome {{ username }}!</p>
</template>

<script setup>
import { useStore } from "vuex";
import { computed } from "vue";

const store = useStore();
const username = computed(() => store.getters.username);
</script>