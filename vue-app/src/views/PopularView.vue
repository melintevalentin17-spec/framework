<script setup>
import { ref } from 'vue'
import { getPopularCapitals } from '../data/capitals.js'
import { RouterLink } from 'vue-router'
import CapitalModal from '../components/CapitalModal.vue'

const popularCapitals = getPopularCapitals()
const selectedCapital = ref(null)
const isModalOpen = ref(false)

const openModal = (capital) => {
  selectedCapital.value = capital
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}
</script>

<template>
  <main class="popular-page">
    <section class="popular-destinations">
      <div class="section-header">
        <div class="title-wrapper">
          <span class="trophy-icon">🏆</span>
          <h2>Cele Mai Populare Capitale</h2>
        </div>
        <p class="subtitle">Top destinații europene bazate pe numărul de vizitatori și rating-ul turistic</p>
      </div>

      <div class="statistics">
        <div class="stat-card">
          <span class="stat-icon">⭐</span>
          <h3>9.2+</h3>
          <p>Rating Mediu</p>
        </div>
        <div class="stat-card">
          <span class="stat-icon">📈</span>
          <h3>90M+</h3>
          <p>Vizitatori Anual</p>
        </div>
        <div class="stat-card">
          <span class="stat-icon">🏆</span>
          <h3>6</h3>
          <p>Top Destinații</p>
        </div>
      </div>

      <div class="cities-list">
        <div 
          v-for="capital in popularCapitals" 
          :key="capital.id" 
          class="city-card"
          @click="openModal(capital)"
        >
          <div class="rank-badge">#{{ capital.rank }}</div>
          <div class="city-image">
            <img :src="capital.image" :alt="capital.name">
            <span class="country-tag">{{ capital.country }}</span>
          </div>
          <div class="city-content">
            <div class="city-header">
              <div class="city-title">
                <h3>{{ capital.name }}</h3>
                <div class="city-tags">
                  <span class="tag">#{{ capital.rank }} Top Destinație</span>
                  <span class="tag">{{ capital.visitors }} anual</span>
                </div>
              </div>
              <div class="city-rating">
                <span class="star">⭐</span>
                <span class="rating">{{ capital.rating }}</span>
                <span class="rating-text">Rating</span>
              </div>
            </div>
            <p class="city-description">{{ capital.description }}</p>
            <div class="city-tags-section">
              <h4>De ce este populară:</h4>
              <div class="tags">
                <span 
                  v-for="feature in capital.features" 
                  :key="feature" 
                  class="feature-tag"
                >
                  {{ feature }}
                </span>
              </div>
            </div>
            <div class="city-info">
              <div class="info-item">
                <span class="info-icon">👥</span>
                <span>{{ capital.population }}</span>
              </div>
              <div class="info-item">
                <span class="info-icon">🌍</span>
                <span>{{ capital.language }}</span>
              </div>
              <div class="info-item">
                <span class="info-icon">🏛️</span>
                <span>{{ capital.landmark }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CapitalModal 
        :capital="selectedCapital" 
        :isOpen="isModalOpen" 
        @close="closeModal" 
      />

      <div class="see-all-section">
        <h3>Vrei să vezi mai multe?</h3>
        <p>Explorează toate cele 12 capitale europene din colecția noastră</p>
        <RouterLink to="/capitale" class="see-all-button">
          Vezi Toate Capitalele →
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.popular-page {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.popular-destinations {
  position: relative;
  padding: 4rem 5%;
  background-color: transparent;
  overflow: hidden;
}

.popular-destinations::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), 
    url('https://s3-eu-north-1.amazonaws.com/py3.visitsweden.com/original_images/2018-07-05_041957-146932_IBSweb.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  z-index: 0;
}

.popular-destinations > * {
  position: relative;
  z-index: 1;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2,
.section-header .subtitle {
  color: #fff;
  text-shadow: 0 3px 8px rgba(0,0,0,0.7);
}

.title-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.trophy-icon {
  font-size: 2rem;
}

.subtitle {
  color: #ccc;
}

.statistics {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 4rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  flex: 1;
  max-width: 200px;
}

.stat-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.stat-card h3 {
  font-size: 2rem;
  margin: 0.5rem 0;
  color: #2d3436;
}

.stat-card p {
  color: #6c757d;
}

.cities-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 4rem;
}

.city-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  position: relative;
  display: flex;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.city-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

.rank-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #f39c12;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  z-index: 1;
}

.city-image {
  width: 300px;
  position: relative;
  flex-shrink: 0;
}

.city-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.country-tag {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255,255,255,0.92);
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.9rem;
  color: #222;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}

.city-content {
  padding: 2rem;
  flex: 1;
}

.city-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.city-title h3 {
  margin: 0;
  font-size: 1.5rem;
  color: #333;
}

.city-tags {
  margin-top: 0.5rem;
}

.tag {
  background: #e9ecef;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.9rem;
  margin-right: 0.5rem;
  display: inline-block;
  color: #333;
}

.city-rating {
  text-align: right;
}

.rating {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 0.25rem;
  color: #333;
}

.rating-text {
  color: #6c757d;
  font-size: 0.9rem;
}

.city-description {
  color: #6c757d;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.city-tags-section h4 {
  margin-bottom: 0.5rem;
  color: #333;
}

.feature-tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  margin-right: 0.5rem;
  display: inline-block;
  margin-bottom: 0.5rem;
}

.city-info {
  margin-top: 1.5rem;
  display: flex;
  gap: 2rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #333;
}

.info-icon {
  color: #6c757d;
}

.see-all-section {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 15px;
  margin-top: 2rem;
}

.see-all-section h3 {
  color: #0056b3;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}

.see-all-section p {
  color: #555;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.see-all-button {
  display: inline-block;
  background: #007bff;
  color: white;
  padding: 1rem 2rem;
  border-radius: 25px;
  text-decoration: none;
  margin-top: 1rem;
  transition: background-color 0.3s;
}

.see-all-button:hover {
  background: #0056b3;
}

@media (max-width: 968px) {
  .city-card {
    flex-direction: column;
  }
  
  .city-image {
    width: 100%;
    height: 200px;
  }
  
  .statistics {
    flex-direction: column;
    align-items: center;
  }
  
  .stat-card {
    width: 200px;
  }
}
</style>
