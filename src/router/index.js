import { createRouter, createWebHistory } from 'vue-router';

// Route guards
const requireAuth = (to, from, next) => {
  const token = localStorage.getItem('ticketapp_session');
  if (token) {
    next();
  } else {
    next('/auth/login');
  }
};

const routes = [
  {
    path: '/',
    name: 'Landing',
    component: () => import('@/views/LandingPage.vue')
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: () => import('@/views/LoginPage.vue')
  },
  {
    path: '/auth/signup',
    name: 'Signup',
    component: () => import('@/views/SignupPage.vue')
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/DashboardPage.vue'),
    beforeEnter: requireAuth
  },
  {
    path: '/tickets',
    name: 'TicketManagement',
    component: () => import('@/views/TicketManagementPage.vue'),
    beforeEnter: requireAuth
  },
  {
    path: '/tickets/new',
    name: 'NewTicket',
    component: () => import('@/views/NewTicketPage.vue'),
    beforeEnter: requireAuth
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;