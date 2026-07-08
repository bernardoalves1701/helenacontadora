// ===== HELENA CONTABILIDADE — script.js =====

// --- Navbar scroll effect ---
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// --- Mobile hamburger menu ---
const hamburger = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// --- Intersection Observer for animations ---
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add animation classes and observe
const animateElements = () => {
  const sections = [
    { id: 'hero-text',         cls: 'fade-left' },
    { id: 'hero-photo',        cls: 'fade-right' },
    { id: 'sobre-visual',      cls: 'fade-left' },
    { id: 'sobre-content',     cls: 'fade-right' },
    { id: 'servicos-grid',     cls: 'fade-up' },
    { id: 'numeros-content',   cls: 'fade-up' },
    { id: 'depoimentos-grid',  cls: 'fade-up' },
    { id: 'processo-steps',    cls: 'fade-up' },
    { id: 'contato-info',      cls: 'fade-left' },
    { id: 'contato-form-wrapper', cls: 'fade-right' },
  ];

  sections.forEach(({ id, cls }) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add(cls);
      observer.observe(el);
    }
  });
};

animateElements();

// --- Animated number counter ---
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numbers = entry.target.querySelectorAll('.stat-number');
      numbers.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
          current += step;
          if (current < target) {
            num.textContent = Math.floor(current);
            requestAnimationFrame(update);
          } else {
            num.textContent = target;
          }
        };
        requestAnimationFrame(update);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) statsObserver.observe(statsGrid);

// --- Stagger cards animations ---
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.servico-card, .depo-card, .step');
      cards.forEach((card, i) => {
        card.style.animationDelay = `${i * 80}ms`;
        card.classList.add('fade-up');
        setTimeout(() => card.classList.add('visible'), i * 80);
      });
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

const grids = document.querySelectorAll('.servicos-grid, .depoimentos-grid, .processo-steps');
grids.forEach(g => cardObserver.observe(g));

// --- Form submission ---
const form = document.getElementById('contato-form');
const btnEnviar = document.getElementById('btn-enviar');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    shake(btnEnviar);
    return;
  }

  // Simulate sending
  btnEnviar.textContent = 'Enviando...';
  btnEnviar.disabled = true;

  setTimeout(() => {
    btnEnviar.textContent = '✓ Mensagem enviada!';
    btnEnviar.style.background = '#2D6A4F';
    form.reset();

    setTimeout(() => {
      btnEnviar.textContent = 'Enviar Mensagem';
      btnEnviar.style.background = '';
      btnEnviar.disabled = false;
    }, 3500);
  }, 1200);
});

function shake(el) {
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => {
    el.style.animation = '';
  }, { once: true });
}

// Add shake keyframe dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-6px); }
    80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

// --- Active nav link on scroll ---
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a:not(.btn-nav)');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--gold)';
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));

// --- Smooth scroll for anchors ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// --- WhatsApp float show/hide ---
const waFloat = document.getElementById('whatsapp-float');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 400) {
    waFloat.style.opacity = '1';
    waFloat.style.transform = currentScroll > lastScroll ? 'translateY(0)' : 'translateY(0)';
  } else {
    waFloat.style.opacity = currentScroll > 200 ? '1' : '0';
  }
  lastScroll = currentScroll;
}, { passive: true });

// Initial state
waFloat.style.opacity = '0';
waFloat.style.transition = 'opacity 0.4s ease, transform 0.3s ease';
