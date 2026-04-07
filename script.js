// ─── CURSOR ───────────────────────────────────────────────
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

// ─── BUBBLE CURSOR ────────────────────────────────────────
const canvas = document.getElementById('bubble-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const bubbles = [];
const colors = ['rgba(0,229,255,', 'rgba(57,255,122,', 'rgba(0,180,255,'];

class Bubble {
  constructor(x, y) {
    this.x = x; this.y = y;
    this.r = Math.random() * 14 + 4;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.alpha = 0.6 + Math.random() * 0.4;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = -(Math.random() * 2 + 0.5);
    this.life = 0;
    this.maxLife = 60 + Math.random() * 40;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    this.life++;
    this.alpha -= 0.012;
    this.r -= 0.05;
  }
  draw() {
    if (this.alpha <= 0 || this.r <= 0) return;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.strokeStyle = this.color + this.alpha + ')';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = this.color + (this.alpha * 0.4) + ')';
    ctx.fill();
  }
}

let lastBubble = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastBubble > 40) {
    bubbles.push(new Bubble(e.clientX, e.clientY));
    lastBubble = now;
  }
});

(function animateBubbles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = bubbles.length - 1; i >= 0; i--) {
    bubbles[i].update();
    bubbles[i].draw();
    if (bubbles[i].alpha <= 0 || bubbles[i].life > bubbles[i].maxLife) {
      bubbles.splice(i, 1);
    }
  }
  requestAnimationFrame(animateBubbles);
})();

// ─── NAVBAR ───────────────────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Highlight active nav on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navItems.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + e.target.id
          ? 'var(--accent)' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

// ─── SCROLL FADE ANIMATIONS ───────────────────────────────
const fadeEls = document.querySelectorAll('.fade-up');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => fadeObs.observe(el));

// ─── TYPEWRITER ───────────────────────────────────────────
const typeEl = document.getElementById('typewriter-text');
const phrases = [
  'B.E. ISE Student',
  'Python Developer',
  'ML Enthusiast',
  'Problem Solver',
  'Full-Stack Learner'
];
let phraseIdx = 0, charIdx = 0, deleting = false;
function typeCycle() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typeEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeCycle, 1600);
      return;
    }
    setTimeout(typeCycle, 80);
  } else {
    typeEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
    setTimeout(typeCycle, 40);
  }
}
typeCycle();

// ─── COUNTER ANIMATION ────────────────────────────────────
function animateCount(el, target, suffix = '') {
  let start = 0;
  const dur = 1500;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const prog = Math.min(elapsed / dur, 1);
    const ease = 1 - Math.pow(1 - prog, 3);
    el.textContent = (target % 1 === 0
      ? Math.floor(ease * target)
      : (ease * target).toFixed(1)) + suffix;
    if (prog < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('[data-count]');
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const val = parseFloat(el.dataset.count);
      const suf = el.dataset.suffix || '';
      animateCount(el, val, suf);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// ─── CONTACT FORM ─────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.form-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    formSuccess.style.display = 'block';
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, var(--accent2), #00d4ff)';
    contactForm.reset();
    setTimeout(() => {
      formSuccess.style.display = 'none';
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      btn.style.background = '';
    }, 4000);
  }, 1200);
});

// ─── NAVBAR SCROLL EFFECT ─────────────────────────────────
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.background = 'rgba(8,11,16,0.96)';
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    nav.style.background = 'rgba(8,11,16,0.8)';
    nav.style.boxShadow = 'none';
  }
});
