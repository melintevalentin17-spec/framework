<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="home-page">
    <section class="hero">
      <div class="hero-content">
        <h1>Descoperă Capitalele Europei</h1>
        <p>Călătorește virtual prin cele mai frumoase și fascinante capitale europene. De la Paris la Praga, de la Roma la Stockholm - toate te așteaptă să le explorezi.</p>
        <div class="hero-buttons">
          <RouterLink to="/capitale" class="btn btn-primary">Vezi Toate Capitalele</RouterLink>
          <RouterLink to="/popular" class="btn btn-secondary">Recomandări</RouterLink>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="features-grid">
        <div class="card">
          <div class="icon" style="color: #c063e7;"><i class="fas fa-map-marked-alt"></i></div>
          <h3>Explorează 12 Capitale</h3>
          <p>Descoperă frumusețea și istoria capitalelor europene.</p>
        </div>
        <div class="card">
          <div class="icon" style="color: #c063e7;"><i class="fas fa-star"></i></div>
          <h3>Cele Mai Populare</h3>
          <p>Destinații turistice cu cele mai multe atracții.</p>
        </div>
        <div class="card">
          <div class="icon" style="color: #c063e7;"><i class="fas fa-user-check"></i></div>
          <h3>Recomandări Personalizate</h3>
          <p>Pentru turism solo, familie sau cu prietenii.</p>
        </div>
        <div class="card">
          <div class="icon" style="color: #c063e7;"><i class="fas fa-info-circle"></i></div>
          <h3>Informații Complete</h3>
          <p>Populație, limbă, obiective turistice și mai mult.</p>
        </div>
      </div>

      <h2 class="section-title">Începe Explorarea</h2>
      <div class="features-grid">
        <RouterLink to="/capitale" class="card-link">
          <div class="card">
            <div class="icon" style="color: #0d6efd;"><i class="fas fa-globe-europe"></i></div>
            <h3>Toate Capitalele</h3>
            <p>Explorează toate cele 12 capitale din colecția noastră.</p>
          </div>
        </RouterLink>
        <RouterLink to="/popular" class="card-link">
          <div class="card">
            <div class="icon" style="color: #ffc107;"><i class="fas fa-fire"></i></div>
            <h3>Cele Mai Populare</h3>
            <p>Descoperă capitalele cu cele mai multe atracții.</p>
          </div>
        </RouterLink>
        <RouterLink to="/recomandari" class="card-link">
          <div class="card">
            <div class="icon" style="color: #198754;"><i class="fas fa-thumbs-up"></i></div>
            <h3>Recomandări</h3>
            <p>Găsește destinația perfectă pentru tine.</p>
          </div>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  background: url('https://images2.alphacoders.com/546/546391.jpg') no-repeat center center fixed;
  background-size: cover;
  color: #fff;
  min-height: 100vh;
}

.hero {
  padding: 15vh 0;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 700px;
  padding: 1rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.hero-buttons .btn {
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  font-weight: bold;
  margin: 0 0.5rem;
  transition: all 0.3s ease;
  text-shadow: none;
  display: inline-block;
}

.hero-buttons .btn-primary {
  background-color: #fff;
  color: #333;
}

.hero-buttons .btn-primary:hover {
  background-color: #f0f0f0;
}

.hero-buttons .btn-secondary {
  background-color: transparent;
  color: #fff;
  border: 2px solid #fff;
}

.hero-buttons .btn-secondary:hover {
  background-color: #fff;
  color: #333;
}

.features {
  background-color: rgba(40, 40, 40, 0.85);
  backdrop-filter: blur(5px);
  color: #fff;
  padding: 4rem 2rem;
  text-align: center;
}

.section-title {
  font-size: 2rem;
  margin-top: 3rem;
  margin-bottom: 2rem;
}

.features-grid {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.card-link {
  text-decoration: none;
}

.card {
  background-color: #fff;
  color: #333;
  border-radius: 10px;
  padding: 1.5rem;
  width: 280px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.card .icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: bold;
}

.card h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.card p {
  font-size: 0.9rem;
  color: #555;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2.2rem;
  }
}
</style>
