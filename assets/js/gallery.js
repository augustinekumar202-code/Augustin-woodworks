/* ==========================================================================
   Vertex Design + Build - Gallery & Lightbox JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGallery();
});

function initGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (!galleryGrid) return;

  let projects = [];
  let filteredProjects = [];
  let currentProjectIndex = 0;

  // 1. Fetch project data from JSON
  fetch('data/gallery.json')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to load gallery data');
      }
      return response.json();
    })
    .then(data => {
      projects = data;
      filteredProjects = [...projects];
      renderGallery(filteredProjects);
      setupFilters();
    })
    .catch(error => {
      console.error('Error fetching gallery:', error);
      galleryGrid.innerHTML = `<p class="error-msg">Unable to load the gallery at this time. Please try again later.</p>`;
    });

  // 2. Render gallery items
  function renderGallery(items) {
    galleryGrid.innerHTML = '';
    
    if (items.length === 0) {
      galleryGrid.innerHTML = `<p class="no-results-msg">No projects found in this category.</p>`;
      return;
    }

    items.forEach((project, index) => {
      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item reveal';
      galleryItem.setAttribute('data-category', project.category);
      galleryItem.setAttribute('tabindex', '0'); // Make keyboard focusable
      galleryItem.setAttribute('aria-label', `View ${project.title}`);

      const categoryNames = {
        home: 'Home Furniture',
        school: 'School Furniture',
        office: 'Office Furniture',
        trade: 'Timber Trading'
      };
      const displayCategory = categoryNames[project.category] || project.category;

      galleryItem.innerHTML = `
        <img class="gallery-img" src="${project.thumbnail}" alt="${project.title}" loading="lazy">
        <div class="gallery-overlay">
          <span class="gallery-item-cat">${displayCategory}</span>
          <h3 class="gallery-item-title">${project.title}</h3>
          <p style="color: var(--accent-gold); font-size: 0.85rem; margin-bottom: 0;">View Project &rarr;</p>
        </div>
      `;

      // Event listener for opening lightbox
      const openAction = () => {
        currentProjectIndex = index;
        openLightbox(project);
      };

      galleryItem.addEventListener('click', openAction);
      galleryItem.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAction();
        }
      });

      galleryGrid.appendChild(galleryItem);
    });

    // Re-initialize animations for newly added items
    setTimeout(() => {
      const newItems = galleryGrid.querySelectorAll('.reveal');
      newItems.forEach(item => item.classList.add('active'));
    }, 50);
  }

  // 3. Setup category filter buttons
  function setupFilters() {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Toggle active button styling
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        // Filter projects
        if (filterValue === 'all') {
          filteredProjects = [...projects];
        } else {
          filteredProjects = projects.filter(p => p.category === filterValue);
        }

        // Render filtered projects
        renderGallery(filteredProjects);
      });
    });
  }

  // 4. Lightbox logic
  function openLightbox(project) {
    updateLightboxContent(project);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent page scroll
    lightboxClose.focus(); // Set focus to close button
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxContent(project) {
    lightboxImg.src = project.image;
    lightboxImg.alt = project.title;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = `${project.year} | ${project.description}`;
  }

  function showNext() {
    if (filteredProjects.length <= 1) return;
    currentProjectIndex = (currentProjectIndex + 1) % filteredProjects.length;
    updateLightboxContent(filteredProjects[currentProjectIndex]);
  }

  function showPrev() {
    if (filteredProjects.length <= 1) return;
    currentProjectIndex = (currentProjectIndex - 1 + filteredProjects.length) % filteredProjects.length;
    updateLightboxContent(filteredProjects[currentProjectIndex]);
  }

  // Lightbox Button Handlers
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNext);
  lightboxPrev.addEventListener('click', showPrev);

  // Close when clicking overlay (outside content area)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard controls
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    }
  });
}
