// ===== GARBHSAKHI APP.JS =====

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.dataset.delay = (i % 3) * 100;
  revealObserver.observe(el);
});

// ===== COUNTER ANIMATION =====
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
  counterObserver.observe(counter);
});

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

// ===== MOUSE PARTICLE EFFECT =====
document.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.92) {
    createParticle(e.clientX, e.clientY);
  }
});

function createParticle(x, y) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  const tx = (Math.random() - 0.5) * 60;
  const ty = (Math.random() - 0.5) * 60;
  particle.style.cssText = `
    left: ${x}px;
    top: ${y}px;
    --tx: ${tx}px;
    --ty: ${ty}px;
    background: ${Math.random() > 0.5 ? 'rgba(244,63,94,0.7)' : 'rgba(139,92,246,0.7)'};
  `;
  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), 1500);
}

// ===== CHATBOT =====
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

const botResponses = {
  'food': 'Great question! 🥗 During pregnancy, focus on:\n• Leafy greens (spinach, fenugreek)\n• Iron-rich foods (lentils, beans)\n• Calcium sources (milk, curd)\n• Fruits rich in folate (oranges, bananas)\n• Stay hydrated with 8-10 glasses of water daily!',
  'eat': 'Great question! 🥗 During pregnancy, focus on:\n• Leafy greens (spinach, fenugreek)\n• Iron-rich foods (lentils, beans)\n• Calcium sources (milk, curd)\n• Fruits rich in folate (oranges, bananas)\n• Stay hydrated with 8-10 glasses of water daily!',
  'tired': 'Feeling tired is completely normal! 😴 Your body is working hard. Try:\n• Rest whenever you can\n• Short 20-min naps\n• Light walks for energy\n• Iron-rich foods to combat fatigue\n• If extreme, please consult your doctor 🏥',
  'sleep': 'For better sleep during pregnancy 🌙:\n• Sleep on your left side (best for circulation)\n• Use a pregnancy pillow\n• Avoid screens 1 hour before bed\n• Light stretching before sleep\n• Keep room cool and dark',
  'doctor': 'You should see a doctor if you experience 🏥:\n• Heavy bleeding or spotting\n• Severe abdominal pain\n• High fever (above 101°F)\n• Reduced fetal movement\n• Severe headaches or vision changes\n\nAlways trust your instincts — your health matters! 💕',
  'default': 'Thank you for your question! 🌸 I\'m here to support you through your pregnancy journey. For specific medical concerns, please consult your healthcare provider. Is there anything else I can help you with?'
};

function getBotResponse(message) {
  const lower = message.toLowerCase();
  for (const [key, response] of Object.entries(botResponses)) {
    if (lower.includes(key)) return response;
  }
  return botResponses.default;
}

function addMessage(text, isUser = false) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `flex gap-3 chat-msg ${isUser ? 'flex-row-reverse' : ''}`;

  const avatar = document.createElement('div');
  avatar.className = `w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
    isUser
      ? 'bg-gradient-to-br from-rose-400 to-pink-500'
      : 'bg-gradient-to-br from-rose-500 to-lavender-600'
  }`;
  avatar.textContent = isUser ? '👤' : '🤖';

  const bubble = document.createElement('div');
  bubble.className = `rounded-2xl px-4 py-3 max-w-xs text-sm leading-relaxed whitespace-pre-line ${
    isUser
      ? 'bg-gradient-to-br from-rose-500/30 to-lavender-600/30 border border-rose-500/20 rounded-tr-none text-white/90'
      : 'bg-white/10 rounded-tl-none text-white/90'
  }`;
  bubble.textContent = text;

  msgDiv.appendChild(avatar);
  msgDiv.appendChild(bubble);
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const typingDiv = document.createElement('div');
  typingDiv.className = 'flex gap-3 chat-msg typing-msg';
  typingDiv.id = 'typing-indicator';
  typingDiv.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-lavender-600 flex items-center justify-center text-sm flex-shrink-0">🤖</div>
    <div class="bg-white/10 rounded-2xl rounded-tl-none px-4 py-3">
      <div class="typing-indicator flex gap-1 items-center h-4">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const typing = document.getElementById('typing-indicator');
  if (typing) typing.remove();
}

function sendMessage(text) {
  const message = text || chatInput.value.trim();
  if (!message) return;

  addMessage(message, true);
  chatInput.value = '';

  showTyping();
  setTimeout(() => {
    removeTyping();
    addMessage(getBotResponse(message));
  }, 1200 + Math.random() * 800);
}

chatSend.addEventListener('click', () => sendMessage());
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

// Quick questions
document.querySelectorAll('.quick-q').forEach(btn => {
  btn.addEventListener('click', () => {
    sendMessage(btn.textContent.replace(/[🥗😴🏥🌙]/g, '').trim());
  });
});

// ===== MODAL =====
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');
const signupBtn = document.getElementById('signup-btn');
const getStartedBtn = document.getElementById('get-started-btn');
const exploreBtn = document.getElementById('explore-btn');

function openModal() {
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

signupBtn?.addEventListener('click', openModal);
getStartedBtn?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', closeModal);

// Explore button smooth scroll to features
exploreBtn?.addEventListener('click', () => {
  document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
});

// Learn more button
document.getElementById('learn-more-btn')?.addEventListener('click', () => {
  document.getElementById('versions').scrollIntoView({ behavior: 'smooth' });
});

// Demo button
document.getElementById('demo-btn')?.addEventListener('click', () => {
  document.querySelector('.chatbot-container')?.scrollIntoView({ behavior: 'smooth' });
});

// ===== FORM SUBMIT =====
document.getElementById('signup-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('form-name').value;
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '✓ Welcome, ' + (name || 'Mother') + '! 🌸';
  btn.style.background = 'linear-gradient(to right, #10b981, #059669)';
  setTimeout(() => {
    closeModal();
    btn.textContent = 'Create Account 🌸';
    btn.style.background = '';
    e.target.reset();
  }, 2000);
});

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('text-rose-300');
        link.classList.add('text-white/70');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('text-rose-300');
          link.classList.remove('text-white/70');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// ===== PARALLAX ORBS =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const orbs = document.querySelectorAll('.orb');
  orbs.forEach((orb, i) => {
    const speed = 0.1 + i * 0.05;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size/2}px;
      top: ${e.clientY - rect.top - size/2}px;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleAnim 0.6s ease forwards;
      pointer-events: none;
    `;
    if (!this.style.position || this.style.position === 'static') {
      this.style.position = 'relative';
    }
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(style);

console.log('🌸 GarbhSakhi – Caring for Mothers, Supporting Life.');
