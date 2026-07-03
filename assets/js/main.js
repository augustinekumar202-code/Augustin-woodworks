/* ==========================================================================
   Vertex Design + Build - Global JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollAnimations();
  initBackToTop();
  highlightActiveLink();
});

/**
 * Responsive Navigation & Sticky Header
 */
function initNavigation() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle Hamburger Menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent background scrolling when menu is active
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Close Mobile Menu when link clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Scroll Reveal Animations
 */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 100; // Trigger threshold in pixels

      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };

  // Run on load and on scroll
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger initial check
}

/**
 * Back to Top Button
 */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Highlight Current Nav Item based on Pathname
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Extract filename (e.g. "about.html") or default to root "/"
  const filename = currentPath.substring(currentPath.lastIndexOf('/') + 1);

  let activeSet = false;

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (filename === linkHref || (filename === '' && linkHref === 'index.html')) {
      link.classList.add('active');
      activeSet = true;
    } else {
      link.classList.remove('active');
    }
  });

  // Fallback: If no match (e.g. root "/" path in deployment), default to Home index.html
  if (!activeSet && (filename === '' || filename === '/')) {
    const homeLink = document.querySelector('.nav-link[href="index.html"]');
    if (homeLink) homeLink.classList.add('active');
  }
}
