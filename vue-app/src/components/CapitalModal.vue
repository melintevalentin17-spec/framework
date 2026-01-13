<script setup>
defineProps({
  capital: {
    type: Object,
    required: true
  },
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const closeModal = () => {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div class="capital-modal" :class="{ active: isOpen }" @click.self="closeModal">
      <div class="modal-backdrop" @click="closeModal"></div>
      <div class="modal-panel" v-if="capital">
        <button class="modal-close" @click="closeModal">&times;</button>
        
        <div class="modal-image">
          <img :src="capital.image" :alt="capital.name">
          <span class="country-tag">{{ capital.country }}</span>
        </div>
        
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ capital.name }}</h2>
            <div class="rating-badge" v-if="capital.rating">
              <span class="star">⭐</span>
              <span>{{ capital.rating }}</span>
            </div>
          </div>
          
          <div class="modal-info">
            <div class="info-item">
              <i class="fas fa-users"></i>
              <span>{{ capital.population }}</span>
            </div>
            <div class="info-item">
              <i class="fas fa-language"></i>
              <span>{{ capital.language }}</span>
            </div>
            <div class="info-item">
              <i class="fas fa-landmark"></i>
              <span>{{ capital.landmark }}</span>
            </div>
          </div>
          
          <div class="modal-description">
            <h3>Despre {{ capital.name }}</h3>
            <p>{{ capital.description }}</p>
          </div>
          
          <div class="modal-tags" v-if="capital.tags && capital.tags.length">
            <h3>Obiective Turistice</h3>
            <div class="tags-list">
              <span class="tag" v-for="tag in capital.tags" :key="tag">
                <i class="fas fa-map-marker-alt"></i>
                {{ tag }}
              </span>
            </div>
          </div>
          
          <div class="modal-features" v-if="capital.features && capital.features.length">
            <h3>De ce să vizitezi</h3>
            <div class="features-list">
              <span class="feature" v-for="feature in capital.features" :key="feature">
                ✨ {{ feature }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.capital-modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  pointer-events: none;
  padding: 20px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 220ms ease, visibility 220ms ease;
}

.capital-modal.active {
  pointer-events: auto;
  opacity: 1;
  visibility: visible;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(3px);
}

.modal-panel {
  position: relative;
  background: #fff;
  width: 100%;
  max-width: 600px;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  transform: translateY(8px) scale(0.995);
  transition: transform 220ms cubic-bezier(.2,.9,.3,1), box-shadow 220ms ease;
}

.capital-modal.active .modal-panel {
  transform: translateY(0) scale(1);
}

.modal-close {
  position: absolute;
  right: 16px;
  top: 16px;
  background: #fff;
  border: 1px solid #ddd;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  font-size: 1.5rem;
  font-weight: bold;
  transition: all 0.2s ease;
  color: #333;
}

.modal-close:hover {
  background: #f0f0f0;
  transform: scale(1.1);
}

.modal-image {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-image .country-tag {
  position: absolute;
  bottom: 16px;
  left: 16px;
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
}

.modal-content {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.modal-header h2 {
  font-size: 1.8rem;
  color: #333;
  margin: 0;
}

.rating-badge {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  background: #fef3c7;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  color: #92400e;
}

.modal-info {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
  margin-bottom: 1.5rem;
}

.modal-info .info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #555;
}

.modal-info .info-item i {
  color: #667eea;
}

.modal-description {
  margin-bottom: 1.5rem;
}

.modal-description h3,
.modal-tags h3,
.modal-features h3 {
  font-size: 1.1rem;
  color: #333;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.modal-description p {
  color: #666;
  line-height: 1.7;
}

.modal-tags {
  margin-bottom: 1.5rem;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tags-list .tag {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.tags-list .tag i {
  font-size: 0.8rem;
}

.modal-features {
  margin-bottom: 1rem;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.features-list .feature {
  background: #e8f5e9;
  color: #2e7d32;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  font-weight: 500;
}

@media (max-width: 600px) {
  .modal-panel {
    max-height: 95vh;
    margin: 10px;
  }
  
  .modal-image {
    height: 180px;
  }
  
  .modal-info {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .modal-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>
