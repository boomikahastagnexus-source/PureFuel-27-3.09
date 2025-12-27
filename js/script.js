const cards = document.querySelectorAll('.promo-card');
const promoObserver  = new IntersectionpromoObserver (entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('sr-show');
      promoObserver .unobserve(entry.target); // reveal once, stop recalculating
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => promoObserver .observe(card));
