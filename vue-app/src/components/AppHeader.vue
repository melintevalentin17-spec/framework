<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const currentPath = computed(() => route.path)

const navItems = [
  { path: '/', label: 'Acasă' },
  { path: '/capitale', label: 'Toate Capitalele' },
  { path: '/popular', label: 'Cele Mai Populare' },
  { path: '/recomandari', label: 'Recomandări' }
]
</script>

<template>
  <header class="app-header">
    <div class="logo">
      <RouterLink to="/">Capitalele Europene</RouterLink>
    </div>
    <nav>
      <ul>
        <li v-for="item in navItems" :key="item.path">
          <RouterLink 
            :to="item.path" 
            :class="{ active: currentPath === item.path }"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 3rem;
  position: relative;
  z-index: 10;
  background-color: rgba(0, 0, 0, 0.2);
}

.logo a {
  font-size: 1.2rem;
  font-weight: bold;
  color: #fff;
}

nav ul {
  display: flex;
}

nav li {
  margin-left: 1.5rem;
}

nav a {
  font-weight: 500;
  padding: 0.5rem;
  color: #fff;
}

nav a:hover {
  color: #ddd;
}

nav a.active {
  background-color: #333;
  color: #fff;
  border-radius: 5px;
  padding: 0.5rem 1rem;
}

@media (max-width: 768px) {
  .app-header {
    flex-direction: column;
    padding: 1rem;
  }
  nav ul {
    flex-direction: column;
    text-align: center;
    margin-top: 1rem;
  }
  nav li {
    margin: 0.5rem 0;
  }
}
</style>
