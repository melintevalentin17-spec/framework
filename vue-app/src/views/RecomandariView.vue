<script setup>
import { ref, computed } from 'vue'
import CapitalCard from '../components/CapitalCard.vue'
import CapitalModal from '../components/CapitalModal.vue'
import { getCapitalsByCategory } from '../data/capitals.js'

const activeTab = ref('solo')
const selectedCapital = ref(null)
const isModalOpen = ref(false)

const openModal = (capital) => {
  selectedCapital.value = capital
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const tabs = [
  { id: 'solo', label: '🎒 Turism Solo', description: 'Capitale perfecte pentru călătorii independenți care vor să descopere noi culturi, să cunoască oameni noi și să exploreze în ritmul lor.' },
  { id: 'familie', label: '❤️ În Familie', description: 'Destinații sigure și prietenoase cu copiii, cu activități pentru toate vârstele și facilități potrivite pentru familii.' },
  { id: 'prieteni', label: '👥 Cu Prietenii', description: 'Capitale vibrante cu viață nocturnă animată, activități de grup și experiențe memorabile pentru a crea amintiri de neuitat.' }
]

const filteredCapitals = computed(() => {
  return getCapitalsByCategory(activeTab.value)
})

const activeTabInfo = computed(() => {
  return tabs.find(t => t.id === activeTab.value)
})
</script>

<template>
  <main class="recomandari-page">
    <section class="rec-hero">
      <h2>Recomandări Personalizate</h2>
      <p>Descoperă capitalele europene perfecte pentru stilul tău de călătorie</p>
    </section>

    <section class="rec-tabs">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </section>

    <section class="rec-desc">
      <strong>{{ activeTabInfo?.label }}</strong>
      <p>{{ activeTabInfo?.description }}</p>
    </section>

    <section class="capitale-grid">
      <CapitalCard 
        v-for="capital in filteredCapitals" 
        :key="capital.id" 
        :capital="capital"
        @click="openModal(capital)"
      />
    </section>

    <CapitalModal 
      :capital="selectedCapital" 
      :isOpen="isModalOpen" 
      @close="closeModal" 
    />
  </main>
</template>

<style scoped>
.recomandari-page {
  min-height: 100vh;
  position: relative;
}

.recomandari-page::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), 
    url('https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2020&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  z-index: -1;
}

.rec-hero {
  padding: 4rem 2rem;
  text-align: center;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%);
  color: #fff;
}

.rec-hero h2 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

.rec-hero p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.rec-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

.rec-tabs button {
  padding: 1rem 2rem;
  font-size: 1rem;
  border: 2px solid #ddd;
  border-radius: 30px;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
}

.rec-tabs button:hover {
  border-color: #667eea;
  color: #667eea;
}

.rec-tabs button.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border-color: transparent;
}

.rec-desc {
  text-align: center;
  padding: 2rem;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

.rec-desc strong {
  font-size: 1.3rem;
  color: #333;
  display: block;
  margin-bottom: 0.5rem;
}

.rec-desc p {
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.capitale-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
  max-width: 1200px;
  margin: 2rem auto;
  background-color: rgba(248, 248, 248, 0.9);
  backdrop-filter: blur(5px);
  border-radius: 20px;
}

@media (max-width: 768px) {
  .rec-tabs {
    flex-direction: column;
    align-items: center;
  }
  
  .rec-tabs button {
    width: 100%;
    max-width: 300px;
  }
  
  .capitale-grid {
    grid-template-columns: 1fr;
    padding: 1rem;
  }
}
</style>
