<template>
  <header class="site-header">
    <nav class="nav-shell">
      <div class="brand">
        <div class="brand-mark">HG</div>
        <div>
          <div class="brand-title">HyperGuest</div>
          <div class="brand-subtitle">Access Console</div>
        </div>
      </div>

      <div v-if="isAuthenticated" class="nav-links">
        <router-link to="/home" class="nav-link" active-class="nav-link--active">
          Home
        </router-link>
        <router-link
          v-if="canAccessEditor"
          to="/editor"
          class="nav-link"
          active-class="nav-link--active"
        >
          Editor
        </router-link>
        <router-link
          v-if="canAccessAdmin"
          to="/admin"
          class="nav-link"
          active-class="nav-link--active"
        >
          Admin
        </router-link>
      </div>

      <div class="nav-actions">
        <div v-if="isAuthenticated" class="user-chip">
          <span class="user-name">{{ username }}</span>
          <span class="user-role">{{ rolesLabel }}</span>
        </div>
        <router-link v-if="!isAuthenticated" to="/" class="btn ghost"> Login </router-link>
        <button v-else class="btn ghost" @click="handleLogout">Logout</button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

const store = useStore();
const router = useRouter();

const isAuthenticated = computed(() => store.getters.isAuthenticated);
const username = computed(() => store.getters.username);
const rolesLabel = computed(() => {
  const roles = store.getters.roles;
  if (!roles.length) {
    return 'No roles';
  }

  return roles.map((role) => role.charAt(0).toUpperCase() + role.slice(1)).join(', ');
});
const canAccessEditor = computed(() => store.getters.isEditor || store.getters.isAdmin);
const canAccessAdmin = computed(() => store.getters.isAdmin);

const handleLogout = () => {
  store.dispatch('logout');
  router.push('/');
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(14px);
  background: linear-gradient(120deg, rgba(255, 255, 255, 0.95), rgba(240, 248, 246, 0.8));
  border-bottom: 1px solid rgba(31, 42, 50, 0.08);
}

.nav-shell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.25rem 2rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 200px;
}

.brand-mark {
  width: 46px;
  height: 46px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #0f1720;
  background: linear-gradient(135deg, #f4b183, #f7d9a8);
  box-shadow: 0 12px 24px rgba(244, 177, 131, 0.35);
}

.brand-title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  letter-spacing: 0.02em;
}

.brand-subtitle {
  font-size: 0.78rem;
  color: var(--ink-muted);
  text-transform: uppercase;
  letter-spacing: 0.18em;
}

.nav-links {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.nav-link {
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-weight: 600;
  color: var(--ink-muted);
  background: transparent;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: var(--ink);
  background: rgba(15, 118, 110, 0.08);
}

.nav-link--active {
  color: #0a4c4b;
  background: rgba(15, 118, 110, 0.15);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.user-chip {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.45rem 0.75rem;
  border-radius: 14px;
  background: rgba(15, 118, 110, 0.08);
  border: 1px solid rgba(15, 118, 110, 0.12);
}

.user-name {
  font-weight: 600;
}

.user-role {
  font-size: 0.72rem;
  color: var(--ink-muted);
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

@media (max-width: 820px) {
  .nav-shell {
    flex-direction: column;
    align-items: flex-start;
  }

  .nav-actions {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
