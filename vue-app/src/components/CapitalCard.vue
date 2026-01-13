<script setup>
defineProps({
  capital: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="capital-card" :data-region="capital.region">
    <div class="card-image-container">
      <img :src="capital.image" :alt="capital.name">
      <span class="country-tag">{{ capital.country }}</span>
    </div>
    <div class="card-info">
      <h3>{{ capital.name }}</h3>
      <p><i class="fas fa-users"></i> {{ capital.population }}</p>
      <p><i class="fas fa-language"></i> {{ capital.language }}</p>
      <p><i class="fas fa-landmark"></i> {{ capital.landmark }}</p>
    </div>
    <div class="card-short" v-if="capital.description">{{ capital.description }}</div>
    <div class="city-tags" v-if="capital.tags && capital.tags.length">
      <span class="tag" v-for="tag in capital.tags" :key="tag">{{ tag }}</span>
    </div>
  </div>
</template>

<style scoped>
.capital-card {
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.capital-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.card-image-container {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.card-image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.country-tag {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background-color: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 0.3rem 0.8rem;
  border-radius: 5px;
  font-size: 0.8rem;
  font-weight: bold;
}

.card-info {
  padding: 1.5rem;
  color: #333;
}

.card-info h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #0b0f1a;
}

.card-info p {
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
  color: #555;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.card-info p i {
  color: #888;
}

.card-short {
  display: none;
}

.city-tags {
  display: none;
}
</style>
