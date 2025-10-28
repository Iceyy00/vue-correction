<template>
  <div class="landing-page">
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>Welcome to DomTicket</h1>
          <p>The smart way to manage your support tickets and keep your customers happy.</p>
          <div class="cta-buttons">
            <router-link to="/auth/login" class="btn btn-primary">Login</router-link>
            <router-link to="/auth/signup" class="btn btn-outline">Get Started</router-link>
          </div>
        </div>
      </div>
      <div class="decorative-circle"></div>
      <div class="wave-bg"></div>
    </section>

    <section class="features container">
      <h2>Why Choose DomTicket?</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <i class="mdi mdi-ticket"></i>
          <h3>Easy Ticket Management</h3>
          <p>Create, track, and resolve tickets efficiently with our intuitive interface.</p>
        </div>
        <div class="feature-card">
          <i class="mdi mdi-clock-outline"></i>
          <h3>Real-time Updates</h3>
          <p>Stay informed with instant updates on ticket status and progress.</p>
        </div>
        <div class="feature-card">
          <i class="mdi mdi-chart-box"></i>
          <h3>Insightful Analytics</h3>
          <p>Get valuable insights with detailed ticket statistics and reports.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'LandingPage'
}
</script>

<style scoped>
.landing-page {
  overflow-x: hidden;
}

.hero {
  position: relative;
  background: linear-gradient(135deg, var(--primary-color), #2980b9);
  color: white;
  padding: 6rem 0;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.hero h1 {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
}

.hero p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-outline {
  border: 2px solid white;
  background: transparent;
  color: white;
}

.btn-outline:hover {
  background: rgba(255, 255, 255, 0.1);
}

.decorative-circle {
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -100px;
  right: -100px;
  z-index: 1;
}

.wave-bg {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 150px;
  background: white;
  clip-path: polygon(100% 0%, 0% 100%, 100% 100%);
}

.features {
  padding: 4rem 0;
  text-align: center;
}

.features h2 {
  margin-bottom: 3rem;
  font-size: 2.5rem;
  color: var(--text-color);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 0 auto;
  max-width: 1200px;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-card i {
  font-size: 3rem;
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.feature-card h3 {
  margin-bottom: 1rem;
  color: var(--text-color);
}

@media (max-width: 768px) {
  .hero {
    padding: 4rem 0;
  }

  .hero h1 {
    font-size: 2.5rem;
  }

  .cta-buttons {
    flex-direction: column;
    gap: 1rem;
  }

  .wave-bg {
    height: 100px;
  }
}
</style>