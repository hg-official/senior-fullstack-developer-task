<template>
    <div class="home">
        <h1>Home Page</h1>
        <WelcomeMessage />
    </div>
</template>

<script setup>
import WelcomeMessage from "../components/WelcomeMessage.vue";
</script>

<style scoped>
.home {
    padding: 2rem;
    text-align: center;
}
</style>
