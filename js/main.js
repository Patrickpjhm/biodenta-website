/* Biodenta — main.js */

(function () {
  'use strict';

  /* ── Navigation scroll shadow ── */
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* ── Mobile hamburger ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    /* Close on outside click */
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Set active navigation state ── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const pageGroups = {
    implant: [
      'implant-system.html', 'tapered-implants.html', 'surgical-instruments.html',
      'prosthetic-components.html', 'mua-solution.html', 'guided-surgery.html'
    ],
    cadcam: [
      'cadcam-parts.html', 'prefab-blank.html', 'ti-base.html',
      'scanbody-analog.html', 'mua-sleeve.html', 'compatible-systems.html'
    ]
  };

  document.querySelectorAll('.nav-link[data-page], .mobile-link[data-page]').forEach(link => {
    if (link.dataset.page === currentPath) link.classList.add('active');
  });

  document.querySelectorAll('[data-nav-group]').forEach(link => {
    const pages = pageGroups[link.dataset.navGroup] || [];
    if (pages.includes(currentPath)) link.classList.add('active');
  });

  document.querySelectorAll('.dropdown-link, .mobile-link-child').forEach(link => {
    const linkPath = link.getAttribute('href')?.split('#')[0];
    if (linkPath === currentPath) link.classList.add('active');
  });

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        if (mobileMenu) {
          hamburger.classList.remove('open');
          mobileMenu.classList.remove('open');
          document.body.style.overflow = '';
        }
      }
    });
  });

  /* ── Fade-in on scroll ── */
  const observeTargets = document.querySelectorAll('.fade-in');
  if (observeTargets.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    observeTargets.forEach(el => io.observe(el));
  }
})();
