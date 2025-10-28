<template>
  <div class="ticket-form">
    <h2>{{ ticket && ticket.id ? 'Edit Ticket' : 'New Ticket' }}</h2>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">Title <span aria-hidden="true" style="color:var(--danger-color)">*</span></label>
        <input id="title" type="text" v-model="form.title" class="form-control" />
        <span v-if="errors.title" class="error-message">{{ errors.title }}</span>
      </div>

      <div class="form-group">
        <label for="status">Status <span aria-hidden="true" style="color:var(--danger-color)">*</span></label>
        <select id="status" v-model="form.status" class="form-control">
          <option disabled value="">Select status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        <span v-if="errors.status" class="error-message">{{ errors.status }}</span>
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea id="description" v-model="form.description" class="form-control" rows="4"></textarea>
        <span v-if="errors.description" class="error-message">{{ errors.description }}</span>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary">Save</button>
        <button type="button" class="btn" @click="$emit('cancel')">Cancel</button>
      </div>
    </form>
  </div>
</template>

<script>
import { reactive, toRefs } from 'vue';
import { useStore } from 'vuex';

export default {
  name: 'TicketForm',
  props: {
    ticket: {
      type: Object,
      default: null
    }
  },
  setup(props, { emit }) {
    const store = useStore();

    const form = reactive({
      id: props.ticket?.id || null,
      title: props.ticket?.title || '',
      status: props.ticket?.status || '',
      description: props.ticket?.description || ''
    });

    const errors = reactive({ title: '', status: '', description: '' });

    const validate = () => {
      let valid = true;
      errors.title = '';
      errors.status = '';
      errors.description = '';

      if (!form.title || !form.title.trim()) {
        errors.title = 'Title is required';
        valid = false;
      }

      const allowedStatuses = ['open', 'in_progress', 'closed'];
      if (!form.status || !allowedStatuses.includes(form.status)) {
        errors.status = 'Status must be one of open, in_progress, closed';
        valid = false;
      }

      if (form.description && form.description.length > 1000) {
        errors.description = 'Description is too long';
        valid = false;
      }

      return valid;
    };

    const handleSubmit = async () => {
      if (!validate()) return;

      try {
        if (form.id) {
          store.commit('UPDATE_TICKET', { ...form });
          emit('saved', { action: 'updated', ticket: { ...form } });
        } else {
          // Only emit the event, let parent handle the ticket creation
          emit('saved', { action: 'create', ticketData: { ...form } });
        }
      } catch (error) {
        console.error('Failed to handle ticket:', error);
      }
    };

    return {
      ...toRefs(form),
      form,
      errors,
      handleSubmit
    };
  }
};
</script>

<style scoped>
.ticket-form h2 {
  margin-bottom: 1rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}
</style>