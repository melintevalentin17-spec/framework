document.addEventListener('DOMContentLoaded', () => {

  if (!document.getElementById('capitalModal')) {
    const modalHTML = `
      <div class="modal-backdrop" data-close></div>
      <div class="modal-panel" role="dialog" aria-modal="true">
        <button class="modal-close" aria-label="Închide" data-close>✕</button>
        <div class="modal-hero" id="modalHero">
          <span class="modal-country-tag" id="modalCountry">Țară</span>
        </div>
        <div class="modal-content">
          <h2 class="modal-title" id="modalTitle">Titlu</h2>
          <div class="modal-info-grid">
            <div class="info-pill"><span class="info-icon">👥</span><span class="info-label">Populație</span><span class="info-value" id="modalPop">-</span></div>
            <div class="info-pill"><span class="info-icon">🌍</span><span class="info-label">Limbă</span><span class="info-value" id="modalLang">-</span></div>
            <div class="info-pill"><span class="info-icon">🏛️</span><span class="info-label">Țară</span><span class="info-value" id="modalLand">-</span></div>
          </div>
          <p class="modal-desc" id="modalDesc">Descriere detaliată...</p>
          <div class="modal-objectives">
            <div class="objectives-header"><span class="objectives-icon">🏛️</span><strong>Obiective Turistice</strong></div>
            <div class="modal-tags" id="modalTags"></div>
          </div>
        </div>
      </div>
    `;
    const wrapper = document.createElement('div');
    wrapper.id = 'capitalModal';
    wrapper.className = 'capital-modal';
    wrapper.innerHTML = modalHTML;
    document.body.appendChild(wrapper);
  }

  const modal = document.getElementById('capitalModal');
  const elements = {
    hero: document.getElementById('modalHero'),
    title: document.getElementById('modalTitle'),
    country: document.getElementById('modalCountry'),
    pop: document.getElementById('modalPop'),
    lang: document.getElementById('modalLang'),
    land: document.getElementById('modalLand'),
    desc: document.getElementById('modalDesc'),
    tags: document.getElementById('modalTags')
  };

  function extractText(p, regex) {
    return p ? p.textContent.trim().replace(regex, '').trim() : '-';
  }

  function openModalFromCard(card) {
    const img = card.querySelector('img');
    if (img?.src) elements.hero.style.backgroundImage = `url('${img.src}')`;

    const h3 = card.querySelector('h3');
    const countryTag = card.querySelector('.country-tag');
    const country = countryTag?.textContent.trim() || '';

    elements.title.textContent = h3?.textContent.trim() || 'Capitală';
    elements.country.textContent = country;

    // Handle both .card-info p (capitale.html) and .city-info .info-item (popular.html)
    let pop = '-', lang = '-', land = country || '-';
    
    // Try .card-info p first (capitale.html style)
    const paras = Array.from(card.querySelectorAll('.card-info p') || []);
    if (paras.length >= 3) {
      pop = extractText(paras[0], /^[^0-9]+/);
      lang = extractText(paras[1], /^[^A-Za-zĂÂÎȘȚăâîșț]+/);
      land = country || extractText(paras[2], /^[^A-Za-z0-9]+/);
    } else {
      // Fall back to .city-info .info-item (popular.html style)
      const infoItems = Array.from(card.querySelectorAll('.city-info .info-item') || []);
      if (infoItems.length >= 3) {
        pop = infoItems[0]?.textContent.trim().replace('👥', '').trim() || '-';
        lang = infoItems[1]?.textContent.trim().replace('🌍', '').trim() || '-';
        land = infoItems[2]?.textContent.trim().replace('🏛️', '').trim() || country || '-';
      }
    }
    
    elements.pop.textContent = pop;
    elements.lang.textContent = lang;
    elements.land.textContent = land;

    const cardDesc = card.querySelector('.card-description')?.textContent.trim() || 
                     card.querySelector('.card-short')?.textContent.trim() || 
                     card.querySelector('.city-description')?.textContent.trim() || 
                     `${elements.title.textContent} este capitala ${country}.`;
    elements.desc.textContent = cardDesc;

    elements.tags.innerHTML = '';
    const tagsSet = new Set();
    card.querySelectorAll('.city-tags .tag').forEach(t => tagsSet.add(t.textContent.trim()));
    card.querySelectorAll('.feature-tag').forEach(t => tagsSet.add(t.textContent.trim()));
    if (tagsSet.size < 5) {
      tagsSet.add(paras[2]?.textContent.trim() || 'Landmark');
      tagsSet.add(country);
      ['Centrul istoric', 'Muzeu principal', 'Piaţa centrală'].forEach(fb => {
        if (tagsSet.size >= 5) return;
        tagsSet.add(fb);
      });
    }
    Array.from(tagsSet).slice(0, 8).forEach(tagText => {
      const span = document.createElement('span');
      span.className = 'modal-tag';
      span.textContent = tagText;
      elements.tags.appendChild(span);
    });

    modal.classList.add('active');
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.documentElement.style.overflow = '';
  }

  // Modal events
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-close]')) {
      closeModal();
      ev.stopPropagation();
    } else if (!ev.target.closest('.capital-modal')) {
      const card = ev.target.closest('.capital-card, .city-card');
      if (card) {
        openModalFromCard(card);
        ev.stopPropagation();
      }
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeModal();
  });

  // Search & Filter
  const searchInput = document.getElementById('searchInput');
  const filterDropdown = document.getElementById('filterDropdownToggle');
  const dropdownMenu = document.getElementById('dropdownMenu');
  const capitaleGrid = document.getElementById('capitaleGrid');
  let currentFilter = 'toate';

  if (filterDropdown && dropdownMenu) {
    filterDropdown.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle('open');
    });

    dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownMenu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        currentFilter = item.dataset.filter;
        dropdownMenu.classList.remove('open');
        applyFilters();
      });
    });
  }

  function applyFilters() {
    if (!capitaleGrid) return;
    const searchTerm = searchInput?.value.toLowerCase() || '';
    capitaleGrid.querySelectorAll('.capital-card').forEach(card => {
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const country = card.querySelector('.country-tag')?.textContent.toLowerCase() || '';
      const region = card.dataset.region;
      const matches = (title.includes(searchTerm) || country.includes(searchTerm)) && 
                      (currentFilter === 'toate' || region === currentFilter);
      card.style.display = matches ? '' : 'none';
    });
  }

  if (searchInput) searchInput.addEventListener('input', applyFilters);
  document.addEventListener('click', () => dropdownMenu?.classList.remove('open'));
});
