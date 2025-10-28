<template>
  <div class="dashboard-page">
    <div class="container">
      <header class="dashboard-header">
        <h1>Welcome back, {{ user?.email }}</h1>
        <router-link to="/tickets/new" class="btn btn-primary">
          <i class="mdi mdi-plus"></i> New Ticket
        </router-link>
      </header>

      <section class="stats-section">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon status-total">
              <i class="mdi mdi-ticket"></i>
            </div>
            <div class="stat-content">
              <h3>Total Tickets</h3>
              <p class="stat-value">{{ stats.total }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon status-open">
              <i class="mdi mdi-ticket-outline"></i>
            </div>
            <div class="stat-content">
              <h3>Open Tickets</h3>
              <p class="stat-value">{{ stats.open }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon status-in-progress">
              <i class="mdi mdi-progress-clock"></i>
            </div>
            <div class="stat-content">
              <h3>In Progress</h3>
              <p class="stat-value">{{ stats.inProgress }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon status-closed">
              <i class="mdi mdi-check-circle"></i>
            </div>
            <div class="stat-content">
              <h3>Resolved</h3>
              <p class="stat-value">{{ stats.closed }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="recent-tickets">
        <h2>Recent Tickets</h2>
        <div class="tickets-list" v-if="tickets.length > 0">
          <div v-for="ticket in tickets.slice(0, 5)" :key="ticket.id" class="ticket-card">
            <div class="ticket-header">
              <h3>{{ ticket.title }}</h3>
              <span class="status-badge" :class="`status-${ticket.status}`">
                {{ ticket.status?.replace('_', ' ') || 'Unknown' }}
              </span>
            </div>
            <p class="ticket-description">{{ ticket.description }}</p>
            <router-link :to="`/tickets/${ticket.id}`" class="btn btn-text">
              View Details
              <i class="mdi mdi-arrow-right"></i>
            </router-link>
          </div>
        </div>
        <div v-else class="empty-state">
          <i class="mdi mdi-ticket-outline empty-icon"></i>
          <p>No tickets found</p>
          <router-link to="/tickets/new" class="btn btn-primary">Create Your First Ticket</router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'DashboardPage',
  setup() {
    const store = useStore();

    const user = computed(() => store.state.user);
    const tickets = computed(() => store.state.tickets);
    const stats = computed(() => store.getters.ticketStats);

    onMounted(() => {
      store.dispatch('fetchTickets');
    });

    return {
      user,
      tickets,
      stats
    };
  }
};
</script>

<style scoped>
.dashboard-page {
  padding: 2rem 0;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.dashboard-header h1 {
  color: var(--text-color);
  font-size: 2rem;
}

.stats-section {
  margin-bottom: 3rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.status-total {
  background: var(--primary-color);
  color: white;
}

.status-open {
  background: var(--success-color);
  color: white;
}

.status-in-progress {
  background: var(--warning-color);
  color: white;
}

.status-closed {
  background: var(--text-color);
  color: white;
}

.stat-content h3 {
  font-size: 1rem;
  color: #666;
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--text-color);
}

.recent-tickets {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
}

.recent-tickets h2 {
  margin-bottom: 1.5rem;
  color: var(--text-color);
}

.tickets-list {
  display: grid;
  gap: 1rem;
}

.ticket-card {
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: var(--border-radius);
}

.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.ticket-header h3 {
  font-size: 1.1rem;
  color: var(--text-color);
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  text-transform: capitalize;
}

.status-badge.status-open {
  background: rgba(46, 204, 113, 0.1);
  color: var(--success-color);
}

.status-badge.status-in_progress {
  background: rgba(241, 196, 15, 0.1);
  color: var(--warning-color);
}

.status-badge.status-closed {
  background: rgba(44, 62, 80, 0.1);
  color: var(--text-color);
}

.ticket-description {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.btn-text {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
}

.empty-state {
  text-align: center;
  padding: 3rem 0;
}

.empty-icon {
  font-size: 4rem;
  color: #ddd;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .dashboard-header .btn {
    width: 100%;
  }

  .stat-card {
    padding: 1rem;
  }
}
</style>