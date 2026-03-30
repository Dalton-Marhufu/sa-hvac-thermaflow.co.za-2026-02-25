const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal animations
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

reveals.forEach(el => revealObserver.observe(el));

// Hero animated counters via requestAnimationFrame
const counters = document.querySelectorAll('.counter');
let countersStarted = false;

function animateCounter(counter, target, duration = 1300) {
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const value = Math.floor(eased * target);
    counter.textContent = value.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(tick);
}

const heroStats = document.querySelector('.stats');
if (heroStats) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach(counter => {
          const target = Number(counter.dataset.target || 0);
          animateCounter(counter, target);
        });
      }
    });
  }, { threshold: 0.5 });

  counterObserver.observe(heroStats);
}

// Simulated async form submit with success state
const form = document.getElementById('enquiry-form');
const formStatus = document.getElementById('form-status');

if (form && formStatus) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      formStatus.textContent = 'Please fill in all required fields correctly.';
      formStatus.style.color = '#ff9a9a';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formStatus.textContent = 'Submitting your enquiry...';
    formStatus.style.color = '#9fd6ff';

    await new Promise(resolve => setTimeout(resolve, 1200));

    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Enquiry';
    formStatus.textContent = 'Thanks! Your enquiry was sent successfully. We will contact you shortly.';
    formStatus.style.color = '#67e8c8';
  });
}
