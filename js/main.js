(function () {
  'use strict';

  function renderMarquee() {
    const track = document.getElementById('marqueeTrack');
    if (!track) return;
    const card = (c) => `
      <div class="marquee-card">
        <img src="${avatarUrl(c.name)}" alt="" width="44" height="44" loading="lazy">
        <div><span class="marquee-card__name">${c.name}</span><span class="marquee-card__result">${c.result}</span></div>
      </div>`;
    const html = MARQUEE_CLIENTS.map(card).join('');
    track.innerHTML = `<div class="marquee-group">${html}</div><div class="marquee-group" aria-hidden="true">${html}</div>`;
  }

  function renderShortCarousel() {
    const track = document.getElementById('shortCarousel');
    if (!track) return;
    track.innerHTML = SHORT_VIDEOS.map((v) => `
      <article class="video-card video-card--short">
        <div class="video-card__embed">
          <iframe src="https://www.youtube.com/embed/${v.id}?autoplay=0&modestbranding=1&rel=0" title="${v.name} video" loading="lazy" allowfullscreen></iframe>
        </div>
        <div class="video-card__meta">
          <img src="${avatarUrl(v.name)}" alt="" width="32" height="32" loading="lazy">
          <div><strong>${v.name}</strong><span>${v.followers}</span></div>
        </div>
      </article>`).join('');
  }

  function renderLongCarousel() {
    const track = document.getElementById('longCarousel');
    if (!track) return;
    track.innerHTML = LONG_VIDEOS.map((id) => `
      <article class="video-card video-card--long">
        <div class="video-card__embed video-card__embed--landscape">
          <iframe src="https://www.youtube.com/embed/${id}?autoplay=0&modestbranding=1&rel=0" title="Long form video" loading="lazy" allowfullscreen></iframe>
        </div>
      </article>`).join('');
  }

  function testimonialCard(t) {
    return `
      <div class="testimonial-card">
        <p>"${t.quote}"</p>
        <div class="testimonial-card__author">
          <img src="${avatarUrl(t.name)}" alt="" width="40" height="40" loading="lazy">
          <div><strong>${t.name}</strong><span>${t.role}</span></div>
        </div>
      </div>`;
  }

  function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;
    const half = Math.ceil(TESTIMONIALS.length / 2);
    const left = TESTIMONIALS.slice(0, half).map(testimonialCard).join('');
    const right = TESTIMONIALS.slice(half).map(testimonialCard).join('');
    const mobile = TESTIMONIALS.map(testimonialCard).join('');
    grid.innerHTML = `
      <div class="testimonials__desktop">
        <div class="testimonials__column testimonials__column--up">
          <div class="testimonials__scroll">${left}${left}</div>
        </div>
        <div class="testimonials__column testimonials__column--down">
          <div class="testimonials__scroll">${right}${right}</div>
        </div>
      </div>
      <div class="testimonials__mobile">${mobile}</div>`;
  }

  function renderFaq() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQ_ITEMS.map((item) => `
      <div class="faq__item">
        <button class="faq__question" aria-expanded="false">
          <span>${item.q}</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer"><p>${item.a}</p></div>
      </div>`).join('');
  }

  renderMarquee();
  renderShortCarousel();
  renderLongCarousel();
  renderTestimonials();
  renderFaq();

  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('navbar--scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('navbar__links--open');
    hamburger.classList.toggle('navbar__hamburger--open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('navbar__links--open');
      hamburger?.classList.remove('navbar__hamburger--open');
      hamburger?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = navbar?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.carousel__track');
    const viewport = carousel.querySelector('.carousel__viewport');
    const prev = carousel.querySelector('.carousel__arrow--prev');
    const next = carousel.querySelector('.carousel__arrow--next');
    let index = 0;
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    function getVisible() {
      if (window.innerWidth < 640) return 1;
      if (window.innerWidth < 1024) return carousel.dataset.carousel === 'long' ? 1 : 2;
      return parseInt(carousel.dataset.visible, 10) || 3;
    }

    function getCardWidth() {
      const card = track.querySelector('.video-card');
      if (!card) return 0;
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      return card.offsetWidth + gap;
    }

    function maxIndex() {
      return Math.max(0, track.children.length - getVisible());
    }

    function goTo(i) {
      index = Math.max(0, Math.min(i, maxIndex()));
      track.style.transform = `translateX(-${index * getCardWidth()}px)`;
    }

    prev?.addEventListener('click', () => goTo(index - 1));
    next?.addEventListener('click', () => goTo(index + 1));
    window.addEventListener('resize', () => goTo(index));

    viewport?.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.pageX;
      scrollLeft = index * getCardWidth();
      track.style.transition = 'none';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      track.style.transform = `translateX(-${scrollLeft + startX - e.pageX}px)`;
    });

    window.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition = '';
      const dx = startX - e.pageX;
      goTo(Math.abs(dx) > 50 ? index + (dx > 0 ? 1 : -1) : index);
    });

    let touchStartX = 0;
    viewport?.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    viewport?.addEventListener('touchend', (e) => {
      const dx = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 40) goTo(index + (dx > 0 ? 1 : -1));
    }, { passive: true });
  });

  document.querySelectorAll('.services__tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.services__tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      document.querySelectorAll('.services__panel').forEach((panel) => {
        const show = panel.id === `panel-${target}`;
        panel.hidden = !show;
        panel.classList.toggle('active', show);
        panel.classList.toggle('services__panel--visible', show);
      });
    });
  });

  document.getElementById('faqList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq__question');
    if (!btn) return;
    const item = btn.closest('.faq__item');
    const wasOpen = item.classList.contains('faq__item--open');
    document.querySelectorAll('.faq__item--open').forEach((open) => {
      open.classList.remove('faq__item--open');
      open.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('faq__item--open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) * 150 : 0;
      setTimeout(() => el.classList.add('revealed'), delay);
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .process__step').forEach((el) => revealObserver.observe(el));

  const lineFill = document.querySelector('.process__line-fill');
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) lineFill?.classList.add('process__line-fill--active');
    });
  }, { threshold: 0.3 });

  const timeline = document.querySelector('.process__timeline');
  if (timeline) timelineObserver.observe(timeline);
})();
