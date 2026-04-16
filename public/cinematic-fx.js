// public/cinematic-fx.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Magnetic hover effect for primary buttons
  const magneticButtons = document.querySelectorAll('.hero-cta .btn, .top-actions .btn');
  
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });

  // 2. Intersection Observer for scroll reveal
  const revealElements = document.querySelectorAll('.card, .hero-copy');
  
  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };
  
  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add('cinematic-reveal');
      observer.unobserve(entry.target);
    });
  }, revealOptions);
  
  revealElements.forEach(el => {
    el.style.opacity = '0'; // hide initially if not in view
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    revealOnScroll.observe(el);
  });

  // 3. 3D Tilt Effect on cards
  const cards = document.querySelectorAll('.market-card, .listing-card, .scheme-card, .card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element.
      const y = e.clientY - rect.top;  // y position within the element.
      
      const multiplier = 10;
      const xRotate = multiplier * ((y - rect.height / 2) / (rect.height / 2));
      const yRotate = -multiplier * ((x - rect.width / 2) / (rect.width / 2));
      
      card.style.setProperty('--tilt-x', `${xRotate}deg`);
      card.style.setProperty('--tilt-y', `${yRotate}deg`);
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--tilt-x', `0deg`);
      card.style.setProperty('--tilt-y', `0deg`);
    });
  });

  // 4. Cursor glow on body
  document.body.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
  });
});

// A small CSS injection for the reveal class if not present in styles
const style = document.createElement('style');
style.innerHTML = `
  .cinematic-reveal {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
