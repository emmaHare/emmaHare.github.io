const header = document.querySelector('.site-header');
const glow = document.querySelector('.cursor-glow');
const reveals = document.querySelectorAll('.reveal');
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');

document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

window.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const delay = entry.target.dataset.delay || 0;
    setTimeout(() => entry.target.classList.add('visible'), Number(delay));
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

reveals.forEach((element) => observer.observe(element));

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    projects.forEach((project) => {
      const categories = project.dataset.category.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      project.classList.toggle('hidden', !show);
    });
  });
});
