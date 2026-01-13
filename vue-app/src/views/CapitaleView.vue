<script setup>
import { ref, computed } from 'vue'
import CapitalCard from '../components/CapitalCard.vue'
import CapitalModal from '../components/CapitalModal.vue'
import { capitals, getCapitalsByRegion, searchCapitals } from '../data/capitals.js'

const searchQuery = ref('')
const selectedRegion = ref('toate')
const dropdownOpen = ref(false)
const selectedCapital = ref(null)
const isModalOpen = ref(false)

const openModal = (capital) => {
  selectedCapital.value = capital
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const regions = [
  { value: 'toate', label: 'Toate regiunile' },
  { value: 'vest', label: 'Europa de Vest' },
  { value: 'centrala', label: 'Europa Centrală' },
  { value: 'sud', label: 'Europa de Sud' },
  { value: 'nord', label: 'Europa de Nord' }
]

const filteredCapitals = computed(() => {
  let result = capitals
  
  if (selectedRegion.value !== 'toate') {
    result = getCapitalsByRegion(selectedRegion.value)
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(c => 
      c.name.toLowerCase().includes(query) ||
      c.country.toLowerCase().includes(query)
    )
  }
  
  return result
})

const selectedRegionLabel = computed(() => {
  const region = regions.find(r => r.value === selectedRegion.value)
  return region ? region.label : 'Toate regiunile'
})

const selectRegion = (value) => {
  selectedRegion.value = value
  dropdownOpen.value = false
}

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}
</script>

<template>
  <main class="capitale-page">
    <section class="capitale-hero">
      <h1>Toate Capitalele Europene</h1>
    </section>

    <section class="search-filter-section">
      <div class="search-bar">
        <i class="fas fa-search"></i>
        <input 
          type="text" 
          v-model="searchQuery"
          placeholder="Caută după oraș sau țară..."
        >
      </div>
      
      <div class="filter-dropdown" @click="toggleDropdown">
        <span>{{ selectedRegionLabel }}</span>
        <i class="fas fa-chevron-down"></i>
        
        <div class="dropdown-menu" :class="{ open: dropdownOpen }">
          <a 
            v-for="region in regions" 
            :key="region.value"
            href="#"
            class="dropdown-item"
            :class="{ active: selectedRegion === region.value }"
            @click.prevent="selectRegion(region.value)"
          >
            <span>{{ region.label }}</span>
            <i class="fas fa-check" v-if="selectedRegion === region.value"></i>
          </a>
        </div>
      </div>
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

    <div v-if="filteredCapitals.length === 0" class="no-results">
      <p>Nu am găsit capitale care să corespundă căutării tale.</p>
    </div>
  </main>
</template>

<style scoped>
.capitale-page {
  min-height: 100vh;
  position: relative;
  color: #333;
}

.capitale-page::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), 
    url('https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  z-index: -1;
}

.capitale-hero {
  padding: 4rem 0;
  text-align: center;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
  color: #fff;
}

.capitale-hero h1 {
  font-size: 2.5rem;
  color: #fff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

.search-filter-section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255,255,255,0.2);
}

.search-bar {
  position: relative;
  width: 400px;
  max-width: 90%;
}

.search-bar input {
  width: 100%;
  padding: 0.8rem 1rem 0.8rem 2.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s ease;
}

.search-bar input:focus {
  border-color: #007bff;
}

.search-bar .fas {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #888;
}

.filter-dropdown {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #fff;
  cursor: pointer;
  font-size: 1rem;
  color: #555;
  transition: all 0.3s ease;
  position: relative;
  user-select: none;
}

.filter-dropdown:hover {
  border-color: #007bff;
  color: #007bff;
}

.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 100;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  width: 250px;
  margin-top: 0.5rem;
  padding: 0.5rem 0;
}

.dropdown-menu.open {
  display: block;
}

.dropdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.2rem;
  font-size: 1rem;
  color: #333;
  transition: background-color 0.2s ease;
}

.dropdown-item:hover {
  background-color: #f4f4f4;
}

.dropdown-item .fa-check {
  color: #007bff;
}

.dropdown-item.active {
  font-weight: 500;
  color: #007bff;
}

.capitale-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  background-color: rgba(248, 248, 248, 0.9);
  backdrop-filter: blur(5px);
  border-radius: 20px;
  margin-top: 2rem;
  margin-bottom: 2rem;
}

.no-results {
  text-align: center;
  padding: 3rem;
  color: #fff;
  background-color: rgba(0,0,0,0.3);
  border-radius: 10px;
  margin: 2rem;
}

@media (max-width: 768px) {
  .search-filter-section {
    flex-direction: column;
    gap: 1rem;
  }
  .search-bar {
    width: 100%;
  }
  .filter-dropdown {
    width: 100%;
    justify-content: space-between;
  }
  .capitale-grid {
    grid-template-columns: 1fr;
    padding: 2rem 1rem;
  }
}
</style>
