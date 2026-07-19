/* NexEmpreende — Termos de Uso
   Interações: header scroll, menu mobile, scrollspy no índice, back-to-top */

(function () {
  'use strict';

  // ===== Data de última atualização (fixa: publicação do documento) =====
  // Mantida em 19/07/2026 conforme controle de versão do documento.

  // ===== Header sombreado ao rolar =====
  const header = document.querySelector('.site-header');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (backToTop) {
      const visible = y > 400;
      backToTop.hidden = false;
      backToTop.classList.toggle('visible', visible);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===== Menu mobile =====
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileNav.hidden = !isOpen;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // ===== Back to top =====
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Scrollspy do índice lateral =====
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a'));
  const sections = tocLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Escolhe a seção mais próxima do topo visível
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
  }

  // ===== Reveal on scroll (animação sutil) =====
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.section').forEach((el) => {
      el.style.animationPlayState = 'paused';
      revealObserver.observe(el);
    });
  }
})();
