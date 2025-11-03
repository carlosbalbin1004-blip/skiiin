const elements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
});
elements.forEach(el => observer.observe(el));

const langBtn = document.getElementById('toggle-lang');
let lang = 'es';

langBtn.addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  langBtn.textContent = lang === 'es' ? 'EN' : 'ES';
  document.querySelector('body').classList.toggle('english');
});
