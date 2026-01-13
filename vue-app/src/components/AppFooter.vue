<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-col">
        <h4>EuroCapitals Travel</h4>
        <p>Descoperă frumusețea și diversitatea capitalelor europene cu ghidurile noastre complete și inspirația perfectă pentru următoarea ta aventură.</p>
      </div>

      <div class="footer-col">
        <h4>Navigare Rapidă</h4>
        <ul>
          <li><RouterLink to="/">Acasă</RouterLink></li>
          <li><RouterLink to="/capitale">Toate Capitalele</RouterLink></li>
          <li><RouterLink to="/popular">Cele Mai Populare</RouterLink></li>
          <li><RouterLink to="/recomandari">Recomandări</RouterLink></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Resurse</h4>
        <ul>
          <li><a href="#">Ghid de Călătorie</a></li>
          <li><a href="#">Sfaturi Utile</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Urmărește-ne</h4>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
        </div>
      </div>
    </div>

    <div class="copyright">
      <p>&copy; 2026 EuroCapitals Travel. Toate drepturile rezervate.</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: rgba(11, 15, 26, 0.95);
  backdrop-filter: blur(5px);
  color: #ccc;
  padding-top: 4rem;
}

.footer-container {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  padding: 0 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-col {
  flex: 1;
  min-width: 220px;
  margin: 1rem;
}

.footer-col h4 {
  color: #fff;
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid #444;
  padding-bottom: 0.5rem;
}

.footer-col p,
.footer-col li {
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
}

.footer-col ul li a:hover {
  color: #fff;
  padding-left: 5px;
  transition: all 0.3s ease;
}

.social-icons a {
  color: #bda6a6;
  margin-right: 1rem;
  font-size: 1.2rem;
}

.social-icons a:hover {
  color: #fff;
}

.copyright {
  text-align: center;
  padding: 1.5rem;
  margin-top: 2rem;
  border-top: 1px solid #333;
  font-size: 0.9rem;
  color: #888;
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}
</style>
