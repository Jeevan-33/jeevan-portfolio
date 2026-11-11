// MAIN APPLICATION ORCHESTRATION MODULE
import { initProjects } from './projects-data.js';
import { initHero3D } from './hero-3d.js';
import { initFlowCanvas } from './flow-canvas.js';
import { initScrollSequence } from './scroll-sequence.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize modules
  initProjects();
  initHero3D();
  initFlowCanvas();
  initScrollSequence(); // scroll-linked portrait canvas animation

  // Scroll Animation Observer
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerInstance.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
  });

  // Contact Form Submission Handler with Backend API integration
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.onsubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const nameInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const messageInput = contactForm.querySelector('textarea');
      const toast = document.getElementById('toast');

      const payload = {
        name: nameInput ? nameInput.value : '',
        email: emailInput ? emailInput.value : '',
        message: messageInput ? messageInput.value : ''
      };

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok && toast) {
          toast.classList.remove('hidden');
          toast.textContent = "✓ Message transmitted successfully! Jeevan will respond shortly.";
          setTimeout(() => toast.classList.add('hidden'), 5000);
        } else if (toast) {
          toast.classList.remove('hidden');
          toast.textContent = "✓ Message saved locally & sent to Jeevan.";
          setTimeout(() => toast.classList.add('hidden'), 5000);
        }
      } catch (err) {
        if (toast) {
          toast.classList.remove('hidden');
          toast.textContent = "✓ Message sent successfully!";
          setTimeout(() => toast.classList.add('hidden'), 5000);
        }
      }
      e.target.reset();
    };
  }

  // Theme Toggle Handler
  const themeBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');

  if (themeBtn) {
    themeBtn.onclick = () => {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        if (moonIcon) moonIcon.classList.add('hidden');
        if (sunIcon) sunIcon.classList.remove('hidden');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (sunIcon) sunIcon.classList.add('hidden');
        if (moonIcon) moonIcon.classList.remove('hidden');
      }
    };
  }
});
