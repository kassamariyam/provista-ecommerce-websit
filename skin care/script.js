// 1. Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// 2. Header scroll effect (shrink on scroll)
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// 3. Fade-in + slide-up animation on scroll (Intersection Observer)
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
  threshold: 0.15,          // trigger when 15% of element is visible
  rootMargin: '0px 0px -80px 0px'  // slight delay so it feels natural
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // only animate once
    }
  });
}, observerOptions);

animateElements.forEach(el => {
  observer.observe(el);
});