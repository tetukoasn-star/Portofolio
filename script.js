/* ============================================
   TETUKO PORTFOLIO — JAVASCRIPT (FIXED)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ── */
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');

  if (cursor && trail) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      setTimeout(() => {
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
      }, 80);
    });

    document.querySelectorAll('a, button, .skill-pills span, .contact-card, .exp-card, .edu-item').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* ── HAMBURGER MENU ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── TAB SYSTEM (FIXED) ── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  function showTab(tabId) {
    tabContents.forEach(c => {
      c.style.display = 'none';
      c.classList.remove('active');
    });
    const activeTab = document.getElementById('tab-' + tabId);
    if (activeTab) {
      activeTab.style.cssText = 'display:flex !important; flex-direction:column; gap:1.5rem;';
      activeTab.classList.add('active');
      activeTab.querySelectorAll('.reveal').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    }
  }

  // Default: tampilkan magang
  showTab('magang');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showTab(btn.dataset.tab);
    });
  });

  /* ── COUNTER ANIMATION ── */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = target / (1800 / 16);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Math.floor(current);
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ── ACTIVE NAV HIGHLIGHT ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + id ? 'var(--gold)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* ── TILT CARD ── */
  const cardInner = document.querySelector('.about-card .card-inner');
  if (cardInner) {
    cardInner.addEventListener('mousemove', (e) => {
      const rect = cardInner.getBoundingClientRect();
      const rotateX = ((e.clientY - rect.top - rect.height/2) / rect.height) * -6;
      const rotateY = ((e.clientX - rect.left - rect.width/2) / rect.width) * 6;
      cardInner.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    });
    cardInner.addEventListener('mouseleave', () => { cardInner.style.transform = ''; });
  }

  /* ── TYPING EFFECT ── */
  const roles = ['Staff COD', 'Administrator', 'Entrepreneur', 'Tech Student'];
  const heroRole = document.querySelector('.hero-role');
  if (heroRole) {
    let roleIdx = 0, charIdx = 0, deleting = false, pauseCounter = 0;
    function typeRole() {
      const current = roles[roleIdx];
      if (!deleting && charIdx <= current.length) {
        heroRole.textContent = current.slice(0, charIdx++);
        setTimeout(typeRole, 80);
      } else if (!deleting) {
        if (++pauseCounter < 18) setTimeout(typeRole, 100);
        else { deleting = true; pauseCounter = 0; setTimeout(typeRole, 60); }
      } else if (deleting && charIdx > 0) {
        heroRole.textContent = current.slice(0, charIdx--);
        setTimeout(typeRole, 45);
      } else {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 300);
      }
    }
    setTimeout(typeRole, 1800);
  }

  /* ── PARALLAX ── */
  const shapes = document.querySelectorAll('.shape');
  window.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
    shapes.forEach((shape, i) => {
      const intensity = (i + 1) * 12;
      shape.style.transform = `translate(${xRatio * intensity}px, ${yRatio * intensity}px)`;
    });
  });

  /* ── PARTICLES ── */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const colors = ['rgba(139,92,246,0.9)','rgba(168,85,247,0.9)','rgba(109,40,217,0.9)','rgba(201,168,76,0.7)','rgba(255,255,255,0.4)'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 1;
      const color = colors[Math.floor(Math.random() * colors.length)];
      p.style.cssText = `left:${Math.random()*100}%;width:${size}px;height:${size}px;background:${color};box-shadow:0 0 ${size*3}px ${color};animation-duration:${Math.random()*10+6}s;animation-delay:${Math.random()*10}s;`;
      particlesContainer.appendChild(p);
    }
  }

  /* ── LIGHTBOX ── */
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<button class="lightbox-close">✕</button><img id="lightbox-img" src="" alt="" />';
  document.body.appendChild(lightbox);
  const lbImg = document.getElementById('lightbox-img');
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lbImg.src = item.querySelector('img').src;
      lightbox.classList.add('open');
    });
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

  /* ── FOOTER YEAR ── */
  const footerP = document.querySelector('footer p');
  if (footerP) footerP.innerHTML = footerP.innerHTML.replace('2025', new Date().getFullYear());

});