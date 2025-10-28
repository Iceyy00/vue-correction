<template>
  <div class="new-ticket-page">
    <div class="container">
      <header class="page-header">
        <h1>Create New Ticket</h1>
        <p class="subtitle">Fill in the details below to create a new support ticket</p>
      </header>

      <TicketForm
        :ticket="initialTicketData"
        @saved="onTicketSaved"
      />
    </div>
  </div>
</template>

<script>
import { reactive } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';
import TicketForm from '@/components/tickets/TicketForm.vue';

export default {
  name: 'NewTicketPage',
  components: {
    TicketForm
  },
  setup() {
    const store = useStore();
    const router = useRouter();
    const toast = useToast();

    const initialTicketData = reactive({
      title: '',
      description: '',
      status: 'open',
      priority: 'medium'
    });

    const onTicketSaved = async (result) => {
      if (result.action === 'create') {
        try {
          await store.dispatch('createTicket', result.ticketData);
          toast.success('Ticket created successfully!');
          router.push('/tickets');
        } catch (error) {
          toast.error('Failed to create ticket. Please try again.');
        }
      }
    };

    return {
      initialTicketData,
      onTicketSaved
    };
  }
};
</script>

<style scoped>
.new-ticket-page {
  padding: 2rem 0;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  color: var(--text-color);
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #666;
}

@media (max-width: 768px) {
  .new-ticket-page {
    padding: 1rem 0;
  }
}
</style>