/* ==========================================================================
   BayexSolutions - Brand Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Loading Screen Handler
  initLoadingScreen();

  // 1. Initialize HTML5 Canvas AI Neural Network Background
  initHeroCanvas();

  // 2. Navbar Scroll Behavior & Mobile Navigation
  initNavigation();

  // 3. Theme Toggle (Dark / Light)
  initThemeToggle();

  // 4. Interactive Tech Marquee & Filters
  initTechFilter();

  // 5. Services Category Filter & Detail Modals
  initServices();

  // 6. Interactive Process Timeline
  initTimeline();

  // 7. Solutions Filter & Case Study Modals
  initSolutions();

  // 8. Interactive Pricing & Project Cost Calculator
  initPricingCalculator();

  // 9. FAQ Accordion & Instant Search
  initFAQ();

  // 10. Multi-step Contact Form Validation & Submission
  initContactForm();

  // 11. AI Chatbot Widget ("BayexBot")
  initAIChatbot();

  // 12. Cookie Consent Banner & Scroll Logic
  initCookieAndScroll();
});

/* --------------------------------------------------------------------------
   0. Loading Screen
   -------------------------------------------------------------------------- */
function initLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 600);
  }
}

/* --------------------------------------------------------------------------
   1. Hero Neural Canvas Animation (Logo Brand Colors)
   -------------------------------------------------------------------------- */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const maxParticles = 75;
  const maxDistance = 150;

  let mouse = { x: null, y: null, radius: 180 };

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  // Color palette matching BayexSolutions logo
  const logoColors = ['#0047AB', '#0070F3', '#0099FF', '#00D2FF'];

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 1.3;
      this.vy = (Math.random() - 0.5) * 1.3;
      this.radius = Math.random() * 2.5 + 1.5;
      this.color = logoColors[Math.floor(Math.random() * logoColors.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse attraction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 2.2;
          this.y += (dy / dist) * force * 2.2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = 1 - dist / maxDistance;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 210, 255, ${alpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. Navigation Logic
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.innerHTML = navMenu.classList.contains('open') ? '✕' : '☰';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        if (mobileToggle) mobileToggle.innerHTML = '☰';
      });
    });
  }
}

/* --------------------------------------------------------------------------
   3. Theme Switcher (Dark / Light)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.querySelector('.theme-toggle');
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem('bayex-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  toggleBtn.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bayex-theme', theme);
    updateThemeIcon(theme);
  });

  function updateThemeIcon(theme) {
    toggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  }
}

/* --------------------------------------------------------------------------
   4. Tech Filter
   -------------------------------------------------------------------------- */
function initTechFilter() {
  const filterBtns = document.querySelectorAll('.tech-filter-btn');
  const techBadges = document.querySelectorAll('.tech-badge[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-filter');
      techBadges.forEach(badge => {
        if (cat === 'all' || badge.getAttribute('data-category') === cat) {
          badge.style.display = 'inline-flex';
        } else {
          badge.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Services Filtering & Modals
   -------------------------------------------------------------------------- */
function initServices() {
  const serviceTabs = document.querySelectorAll('.service-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      serviceTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-service-filter');
      serviceCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Process Timeline
   -------------------------------------------------------------------------- */
function initTimeline() {
  const steps = document.querySelectorAll('.timeline-step');
  steps.forEach(step => {
    step.addEventListener('mouseenter', () => {
      steps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');
    });
  });
}

/* --------------------------------------------------------------------------
   7. Solutions Filter & Modal
   -------------------------------------------------------------------------- */
function initSolutions() {
  const portfolioTabs = document.querySelectorAll('.portfolio-tab-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  portfolioTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      portfolioTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-port-filter');
      portfolioCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. Pricing & Custom Cost Calculator
   -------------------------------------------------------------------------- */
function initPricingCalculator() {
  const scopeRange = document.getElementById('calc-scope');
  const timelineRange = document.getElementById('calc-timeline');
  const aiCheckbox = document.getElementById('calc-ai');
  const cloudCheckbox = document.getElementById('calc-cloud');
  const totalCostDisplay = document.getElementById('calc-total');

  if (!scopeRange || !totalCostDisplay) return;

  function calculate() {
    const scopeVal = parseInt(scopeRange.value) || 1;
    const timelineVal = parseInt(timelineRange.value) || 1;
    const hasAI = aiCheckbox && aiCheckbox.checked ? 3500 : 0;
    const hasCloud = cloudCheckbox && cloudCheckbox.checked ? 2500 : 0;

    let base = scopeVal * 2500;
    let speedMultiplier = 1 + (5 - timelineVal) * 0.15;
    let total = Math.round((base + hasAI + hasCloud) * speedMultiplier);

    totalCostDisplay.textContent = `$${total.toLocaleString()}`;
  }

  [scopeRange, timelineRange].forEach(input => {
    if (input) input.addEventListener('input', calculate);
  });

  [aiCheckbox, cloudCheckbox].forEach(chk => {
    if (chk) chk.addEventListener('change', calculate);
  });

  calculate();
}

/* --------------------------------------------------------------------------
   9. FAQ Accordion & Search
   -------------------------------------------------------------------------- */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  const searchInput = document.getElementById('faq-search');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'block' : 'none';
      });
    });
  }
}

/* --------------------------------------------------------------------------
   10. Multi-step Contact Form
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('project-contact-form');
  const formStatus = document.getElementById('form-status');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = 'Sending Request... ⚡';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = 'Project Inquiry Sent! ✅';
      btn.style.background = '#10b981';
      if (formStatus) {
        formStatus.innerHTML = '<div style="padding:14px; background:rgba(16,185,129,0.15); border:1px solid #10b981; color:#10b981; border-radius:10px; margin-top:16px; font-weight:600;">Thank you! Our BayexSolutions architects will review your request and reach out within 2 hours.</div>';
      }
      form.reset();
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   11. AI Chatbot Widget ("BayexBot")
   -------------------------------------------------------------------------- */
function initAIChatbot() {
  const trigger = document.querySelector('.chatbot-trigger');
  const box = document.querySelector('.chatbot-box');
  const closeBtn = document.querySelector('.chatbot-close');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const msgContainer = document.querySelector('.chatbot-messages');

  if (!trigger || !box) return;

  trigger.addEventListener('click', () => box.classList.toggle('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => box.classList.remove('open'));

  const botKnowledge = {
    'services': 'BayexSolutions provides AI & Generative AI Solutions, Web & Mobile App Development, Cloud Architecture (AWS/Azure/GCP), DevOps, UI/UX Design, and Digital Transformation.',
    'solutions': 'We offer pre-engineered solutions including Wedding Portals, Restaurant QR Menus, Corporate Business Sites, E-commerce, School Management Systems, Hospital Systems, AI Chatbots, and Cloud Infrastructure.',
    'pricing': 'Our Starter tier begins at $4,999/project, Professional tier at $12,999, and Custom Enterprise options are available.',
    'timeline': 'Typical web & mobile builds take 4-6 weeks, while enterprise AI systems and cloud migrations range from 8-12 weeks.',
    'hello': 'Hello! 👋 I am BayexBot. How can BayexSolutions help accelerate your software project today?'
  };

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;

    // User Message
    appendMessage(text, 'user');
    input.value = '';

    // Bot Response Logic
    setTimeout(() => {
      let reply = "Thanks for your inquiry! Our senior solution architects at BayexSolutions are ready to discuss your specific requirements. Would you like to schedule a strategy call?";
      const lower = text.toLowerCase();
      
      for (let key in botKnowledge) {
        if (lower.includes(key)) {
          reply = botKnowledge[key];
          break;
        }
      }
      appendMessage(reply, 'bot');
    }, 800);
  }

  function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    msg.textContent = text;
    msgContainer.appendChild(msg);
    msgContainer.scrollTop = msgContainer.scrollHeight;
  }

  if (sendBtn && input) {
    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }
}

/* --------------------------------------------------------------------------
   12. Cookie Consent & Back to Top
   -------------------------------------------------------------------------- */
function initCookieAndScroll() {
  const cookieBanner = document.querySelector('.cookie-banner');
  const acceptBtn = document.getElementById('accept-cookies');

  if (cookieBanner && acceptBtn) {
    if (localStorage.getItem('bayex-cookies-accepted')) {
      cookieBanner.style.display = 'none';
    }
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('bayex-cookies-accepted', 'true');
      cookieBanner.style.display = 'none';
    });
  }
}

/* Modal Helper Function */
function openModal(title, contentHtml) {
  let modal = document.getElementById('global-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close" onclick="closeModal()">✕</button>
        <h3 id="modal-title" style="font-size:1.8rem; margin-bottom:16px; color:var(--accent);"></h3>
        <div id="modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = contentHtml;
  modal.classList.add('open');
}

function closeModal() {
  const modal = document.getElementById('global-modal');
  if (modal) modal.classList.remove('open');
}
