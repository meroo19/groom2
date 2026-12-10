const loader = document.getElementById('loader');
window.addEventListener('load', () => setTimeout(() => loader.classList.add('hidden'), 450));

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const eventDate = new Date('2026-12-24T18:00:00+02:00').getTime();
const ids = ['days', 'hours', 'minutes', 'seconds'];
function updateCountdown() {
  const now = Date.now();
  let distance = eventDate - now;
  if (distance <= 0) {
    ids.forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  const values = [
    Math.floor(distance / (1000 * 60 * 60 * 24)),
    Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    Math.floor((distance % (1000 * 60)) / 1000)
  ];
  ids.forEach((id, index) => document.getElementById(id).textContent = String(values[index]).padStart(2, '0'));
}
updateCountdown();
setInterval(updateCountdown, 1000);
