import { createStore } from 'vuex';

export default createStore({
  state: {
    user: null,
    tickets: [],
    isAuthenticated: false
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user;
      state.isAuthenticated = !!user;
    },
    SET_TICKETS(state, tickets) {
      state.tickets = tickets || [];
    },
    ADD_TICKET(state, ticket) {
      state.tickets = [...state.tickets, ticket];
      localStorage.setItem('tickets', JSON.stringify(state.tickets));
    },
    UPDATE_TICKET(state, updatedTicket) {
      state.tickets = state.tickets.map(ticket => 
        ticket.id === updatedTicket.id ? updatedTicket : ticket
      );
      localStorage.setItem('tickets', JSON.stringify(state.tickets));
    },
    DELETE_TICKET(state, ticketId) {
      state.tickets = state.tickets.filter(ticket => ticket.id !== ticketId);
      localStorage.setItem('tickets', JSON.stringify(state.tickets));
    },
    LOGOUT(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.tickets = [];
      localStorage.removeItem('ticketapp_session');
      localStorage.removeItem('tickets');
    }
  },
  actions: {
    async login({ commit }, credentials) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const token = Math.random().toString(36).substring(7);
          localStorage.setItem('ticketapp_session', token);
          commit('SET_USER', { email: credentials.email });
          resolve({ success: true });
        }, 500);
      });
    },
    async fetchTickets({ commit }) {
      const tickets = JSON.parse(localStorage.getItem('tickets') || '[]');
      commit('SET_TICKETS', tickets);
      return tickets;
    },
    async createTicket({ commit }, ticketData) {
      const newTicket = {
        ...ticketData,
        id: Date.now(),
        status: ticketData.status || 'open',
        createdAt: new Date().toISOString()
      };
      commit('ADD_TICKET', newTicket);
      return newTicket;
    },
    async deleteTicket({ commit }, ticketId) {
      commit('DELETE_TICKET', ticketId);
    }
  },
  getters: {
    isAuthenticated: state => state.isAuthenticated,
    ticketStats: state => ({
      total: state.tickets ? state.tickets.length : 0,
      open: state.tickets ? state.tickets.filter(t => t.status === 'open').length : 0,
      inProgress: state.tickets ? state.tickets.filter(t => t.status === 'in_progress').length : 0,
      closed: state.tickets ? state.tickets.filter(t => t.status === 'closed').length : 0
    })
  }
});