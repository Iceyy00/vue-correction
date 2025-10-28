<template>
  <div class="auth-page">
    <div class="auth-container">
      <h1>Create Account</h1>
      <p class="auth-subtitle">Sign up for a new account</p>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="name">Full Name</label>
          <input
            id="name"
            type="text"
            v-model="formData.name"
            class="form-control"
            :class="{ 'error': errors.name }"
            required
          />
          <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            type="email"
            v-model="formData.email"
            class="form-control"
            :class="{ 'error': errors.email }"
            required
          />
          <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            type="password"
            v-model="formData.password"
            class="form-control"
            :class="{ 'error': errors.password }"
            required
          />
          <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            v-model="formData.confirmPassword"
            class="form-control"
            :class="{ 'error': errors.confirmPassword }"
            required
          />
          <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="isLoading">
          {{ isLoading ? 'Creating Account...' : 'Create Account' }}
        </button>
      </form>

      <p class="auth-footer">
        Already have an account?
        <router-link to="/auth/login">Sign in here</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';

export default {
  name: 'SignupPage',
  setup() {
    const store = useStore();
    const router = useRouter();
    const toast = useToast();

    const formData = reactive({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    const errors = reactive({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    const isLoading = ref(false);

    const validateForm = () => {
      let isValid = true;
      errors.name = '';
      errors.email = '';
      errors.password = '';
      errors.confirmPassword = '';

      if (!formData.name) {
        errors.name = 'Full name is required';
        isValid = false;
      }

      if (!formData.email) {
        errors.email = 'Email is required';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Please enter a valid email address';
        isValid = false;
      }

      if (!formData.password) {
        errors.password = 'Password is required';
        isValid = false;
      } else if (formData.password.length < 6) {
        errors.password = 'Password must be at least 6 characters long';
        isValid = false;
      }

      if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
        isValid = false;
      } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
        isValid = false;
      }

      return isValid;
    };

    const handleSubmit = async () => {
      if (!validateForm()) return;

      isLoading.value = true;
      try {
        await store.dispatch('login', { 
          email: formData.email,
          password: formData.password
        });
        toast.success('Account created successfully!');
        router.push('/dashboard');
      } catch (error) {
        toast.error('Failed to create account. Please try again.');
      } finally {
        isLoading.value = false;
      }
    };

    return {
      formData,
      errors,
      isLoading,
      handleSubmit
    };
  }
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: var(--light-bg);
}

.auth-container {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  width: 100%;
  max-width: 400px;
}

.auth-container h1 {
  text-align: center;
  color: var(--text-color);
  margin-bottom: 0.5rem;
}

.auth-subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
}

.form-control.error {
  border-color: var(--danger-color);
}

.btn {
  width: 100%;
  margin-top: 1rem;
}

.btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.auth-footer {
  text-align: center;
  margin-top: 2rem;
  color: #666;
}

.auth-footer a {
  color: var(--primary-color);
  text-decoration: none;
}

.auth-footer a:hover {
  text-decoration: underline;
}
</style>