<template>
  <div class="ticket-list">
    <div v-if="loading" class="card">Loading tickets...</div>
    <div v-else>
      <div v-if="tickets.length === 0" class="card">No tickets yet</div>
      <div v-else class="tickets-grid">
        <div v-for="ticket in tickets" :key="ticket.id" class="ticket-card card">
          <div class="ticket-top">
            <h3>{{ ticket.title }}</h3>
            <span :class="`status-badge status-${ticket.status}`">{{ ticket.status?.replace('_', ' ') || 'Unknown' }}</span>
          </div>
          <p class="ticket-desc">{{ ticket.description }}</p>
          <div class="ticket-actions">
            <button class="btn btn-text" @click="$emit('edit', ticket)">Edit</button>
            <button class="btn btn-danger" @click="$emit('delete', ticket.id)">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'TicketList',
  setup() {
    const store = useStore();
    const loading = ref(true);

    const tickets = computed(() => store.state.tickets);

    onMounted(async () => {
      try {
        await store.dispatch('fetchTickets');
      } catch (e) {
        // simple error handling - could use toast
        console.error('Failed to load tickets', e);
      } finally {
        loading.value = false;
      }
    });

    return { tickets, loading };
  }
};
</script>

<style scoped>
.tickets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.ticket-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ticket-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ticket-desc {
  color: #666;
  font-size: 0.9rem;
}

.ticket-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
}

.btn-text {
  background: transparent;
  border: none;
  color: var(--primary-color);
  cursor: pointer;
}

.btn-danger {
  background: transparent;
  border: none;
  color: var(--danger-color);
  cursor: pointer;
}

.status-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  font-size: 0.8rem;
}

.status-badge.status-open { color: var(--success-color); }
.status-badge.status-in_progress { color: var(--warning-color); }
.status-badge.status-closed { color: var(--text-color); }
</style>