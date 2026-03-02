// ============================================
// OmniClaw — Landing Page Interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Scroll reveal ---
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));

  // --- Navbar scroll effect ---
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // --- Mobile nav toggle ---
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // --- Terminal copy button ---
  const copyBtn = document.querySelector('.terminal-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const code = document.querySelector('.terminal-body').textContent
        .replace(/\$\s/g, '')
        .replace(/# .*/g, '')
        .trim()
        .split('\n')
        .filter(line => line.trim() && !line.trim().startsWith('#'))
        .join('\n');

      navigator.clipboard.writeText(code).then(() => {
        copyBtn.textContent = 'COPIED';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = 'COPY';
          copyBtn.classList.remove('copied');
        }, 2000);
      });
    });
  }

  // --- Waitlist form ---
  const form = document.querySelector('.waitlist-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      const btn = form.querySelector('button');
      const original = btn.textContent;

      // For now, store in localStorage as placeholder
      const waitlist = JSON.parse(localStorage.getItem('omniclaw-waitlist') || '[]');
      waitlist.push({ email, timestamp: new Date().toISOString() });
      localStorage.setItem('omniclaw-waitlist', JSON.stringify(waitlist));

      btn.textContent = 'REGISTERED ✓';
      btn.style.background = '#34d399';
      form.querySelector('input[type="email"]').value = '';

      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
      }, 3000);
    });
  }

  // --- Smooth anchor scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Hero typing effect for subtitle ---
  const typed = document.querySelector('.typed-text');
  if (typed) {
    const text = typed.dataset.text;
    typed.textContent = '';
    let i = 0;
    const type = () => {
      if (i < text.length) {
        typed.textContent += text[i];
        i++;
        setTimeout(type, 30 + Math.random() * 20);
      }
    };
    setTimeout(type, 800);
  }

});
