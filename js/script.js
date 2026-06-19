/* ============================================================
   Bob's Big Duct HVAC — Main Script
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  initMobileMenu();
  initFaqAccordion();
  setupSmoothScroll();
  setupContactForm();
});

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', function () {
    this.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.classList.remove('active');
      mobileNav.classList.remove('open');
    });
  });
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
  const questions = document.querySelectorAll('.faq-question');

  questions.forEach(function (question) {
    question.addEventListener('click', function () {
      const item = this.parentElement;
      const isOpen = item.classList.contains('open');

      // Close all other items
      const allItems = item.parentElement.querySelectorAll('.faq-item');
      allItems.forEach(function (other) {
        other.classList.remove('open');
      });

      // Toggle this one
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* ---------- Smooth Scroll ---------- */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ---------- Contact Form Handler ---------- */
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Collect form data
    const formData = new FormData(form);
    const data = {};
    formData.forEach(function (value, key) {
      data[key] = value;
    });

    // Simulate API call to placeholder endpoint
    setTimeout(function () {
      form.innerHTML = `
        <div style="text-align:center;padding:2rem;">
          <div style="font-size:3rem;margin-bottom:1rem;color:var(--success);"><i class="fas fa-check-circle"></i></div>
          <h3 style="color:#16a34a;margin-bottom:0.5rem;">Thank You!</h3>
          <p style="color:#64748b;">Your message has been received. We'll get back to you shortly.</p>
          <p style="color:#94a3b8;font-size:0.9rem;margin-top:0.5rem;">For emergencies, call <a href="tel:+1888BIGDUCT" style="font-weight:700;color:#e8751a;">(888) BIG-DUCT</a></p>
        </div>
      `;
    }, 1200);
  });
}