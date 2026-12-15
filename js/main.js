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

  /* ── Highlight the current page section in the horizontal sub-navigation ── */
  const sectionNavigations = [...document.querySelectorAll('.section-subnav, .restorative-subnav')]
    .map(subnav => ({
      subnav,
      items: [...subnav.querySelectorAll('a[href^="#"]')]
        .map(link => ({ link, section: document.getElementById(link.getAttribute('href').slice(1)) }))
        .filter(item => item.section)
    }))
    .filter(group => group.items.length);

  if (sectionNavigations.length) {
    let scheduled = false;
    const updateSectionNavigation = () => {
      scheduled = false;
      sectionNavigations.forEach(({ subnav, items }) => {
        const readingLine = subnav.getBoundingClientRect().bottom + 24;
        let current = items[0];
        items.forEach(item => {
          if (item.section.getBoundingClientRect().top <= readingLine) current = item;
        });
        const previous = items.find(({ link }) => link.classList.contains('is-active'));
        items.forEach(({ link }) => {
          const active = link === current.link;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        if (previous?.link !== current.link) {
          const scroller = subnav.querySelector('.container > div') || subnav.querySelector('.container');
          if (scroller && scroller.scrollWidth > scroller.clientWidth) {
            const linkBounds = current.link.getBoundingClientRect();
            const scrollerBounds = scroller.getBoundingClientRect();
            if (linkBounds.left < scrollerBounds.left || linkBounds.right > scrollerBounds.right) {
              scroller.scrollTo({ left: scroller.scrollLeft + linkBounds.left - scrollerBounds.left - 16, behavior: 'smooth' });
            }
          }
        }
      });
    };
    const scheduleSectionNavigation = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(updateSectionNavigation);
    };
    window.addEventListener('scroll', scheduleSectionNavigation, { passive: true });
    window.addEventListener('resize', scheduleSectionNavigation);
    scheduleSectionNavigation();
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const subnav = document.querySelector('.section-subnav, .restorative-subnav');
        const offset = (nav?.offsetHeight || 72) + (subnav?.offsetHeight || 0) + 12;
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
