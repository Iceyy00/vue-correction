<template>
  <div id="app">
    <header v-if="showHeader" class="header">
      <nav class="container">
        <router-link to="/" class="logo">DomTicket</router-link>
        <div class="nav-links">
          <template v-if="isAuthenticated">
            <router-link to="/dashboard">Dashboard</router-link>
            <router-link to="/tickets">Tickets</router-link>
            <button @click="handleLogout" class="btn btn-logout">Logout</button>
          </template>
          <template v-else>
            <router-link to="/auth/login" class="btn btn-primary">Login</router-link>
            <router-link to="/auth/signup" class="btn btn-outline">Sign Up</router-link>
          </template>
        </div>
      </nav>
    </header>

    <main>
      <router-view></router-view>
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2025 DomTicket. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
  name: 'App',
  setup() {
    const store = useStore();
    const router = useRouter();

    const isAuthenticated = computed(() => store.getters.isAuthenticated);
    const showHeader = computed(() => !['Login', 'Signup'].includes(router.currentRoute.value.name));

    const handleLogout = () => {
      store.commit('LOGOUT');
      router.push('/auth/login');
    };

    return {
      isAuthenticated,
      showHeader,
      handleLogout
    };
  }
};
</script>

<style>
.header {
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: var(--primary-color);
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-links a {
  text-decoration: none;
  color: var(--text-color);
}

.btn-logout {
  background: none;
  border: none;
  color: var(--danger-color);
  cursor: pointer;
}

main {
  margin-top: 72px;
  min-height: calc(100vh - 72px - 60px);
}

.footer {
  background: var(--light-bg);
  padding: 1rem 0;
  text-align: center;
  margin-top: auto;
}

@media (max-width: 768px) {
  .header nav {
    flex-direction: column;
    padding: 1rem;
    gap: 1rem;
  }

  .nav-links {
    flex-direction: column;
    width: 100%;
  }

  .nav-links a {
    width: 100%;
    text-align: center;
  }
}
</style>
