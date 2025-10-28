<template>
  <div class="ticket-page container">
    <div class="ticket-header">
      <h1>Tickets</h1>
      <router-link to="/tickets/new" class="btn btn-primary">New Ticket</router-link>
    </div>

    <div class="ticket-content">
      <TicketList @edit="openEdit" @delete="confirmDelete"></TicketList>
    </div>

    <div v-if="showForm" class="modal-overlay" @click.self="closeForm">
      <div class="modal">
        <TicketForm :ticket="editingTicket" @saved="onSaved" @cancel="closeForm"></TicketForm>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import TicketList from '@/components/tickets/TicketList.vue';
import TicketForm from '@/components/tickets/TicketForm.vue';
import { useStore } from 'vuex';
import { useToast } from 'vue-toastification';

export default {
  name: 'TicketManagementPage',
  components: { TicketList, TicketForm },
  setup() {
    const store = useStore();
    const toast = useToast();

    const showForm = ref(false);
    const editingTicket = ref(null);

    const openEdit = (ticket) => {
      editingTicket.value = { ...ticket };
      showForm.value = true;
    };

    const closeForm = () => {
      showForm.value = false;
      editingTicket.value = null;
    };

    const onSaved = (payload) => {
      // payload could be { action: 'created'|'updated', ticket }
      if (payload.action === 'created') {
        toast.success('Ticket created successfully');
      } else {
        toast.success('Ticket updated successfully');
      }
      closeForm();
    };

    const confirmDelete = (ticketId) => {
      if (confirm('Are you sure you want to delete this ticket?')) {
        store.commit('DELETE_TICKET', ticketId);
        toast.success('Ticket deleted');
      }
    };

    return { showForm, editingTicket, openEdit, closeForm, onSaved, confirmDelete };
  }
};
</script>

<style scoped>
.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.ticket-content {
  min-height: 200px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal {
  width: 100%;
  max-width: 720px;
  background: white;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
}
</style>