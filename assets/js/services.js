/* ==========================================================================
   Vertex Design + Build - Services JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initServices();
});

// SVG Icon Library
const svgIcons = {
  'kitchen-icon': `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 11V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2" />
      <path d="M3 11h18" />
      <path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M9 15v2" />
      <path d="M15 15v2" />
    </svg>`,
  'bath-icon': `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
      <path d="M2 12h20" />
      <path d="M7 12V8a3 3 0 0 1 6 0v4" />
      <path d="M12 5V3a1 1 0 0 1 1-1h2" />
    </svg>`,
  'home-icon': `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>`,
  'outdoor-icon': `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2L2 22h20L12 2z" />
      <path d="M12 9v8" />
      <path d="M9 13h6" />
    </svg>`
};

function initServices() {
  const servicesGrid = document.getElementById('services-grid');

  if (!servicesGrid) return;

  fetch('data/services.json')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to load services data');
      }
      return response.json();
    })
    .then(services => {
      renderServices(services);
    })
    .catch(error => {
      console.error('Error fetching services:', error);
      servicesGrid.innerHTML = `<p class="error-msg">Unable to load services at this time. Please try again later.</p>`;
    });

  function renderServices(services) {
    servicesGrid.innerHTML = '';

    services.forEach(service => {
      const card = document.createElement('div');
      card.className = 'service-card reveal';

      const iconSvg = svgIcons[service.icon] || svgIcons['home-icon'];

      const featuresListHtml = service.features
        .map(feature => `<li>${feature}</li>`)
        .join('');

      card.innerHTML = `
        <div class="service-icon">
          ${iconSvg}
        </div>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        <ul class="service-features">
          ${featuresListHtml}
        </ul>
        <div class="service-price">${service.pricing}</div>
        <a href="contact.html?service=${encodeURIComponent(service.id)}" class="btn btn-secondary btn-sm" style="margin-top: auto; text-align: center; display: block;">
          Request Quote &rarr;
        </a>
      `;

      servicesGrid.appendChild(card);
    });

    // Re-trigger reveal animation check
    setTimeout(() => {
      const cards = servicesGrid.querySelectorAll('.reveal');
      cards.forEach(card => card.classList.add('active'));
    }, 50);
  }
}
