const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const imageDialog = document.querySelector('#image-dialog');
const dialogImage = imageDialog?.querySelector('img');

document.querySelectorAll('.portrait-card').forEach((card) => {
  card.addEventListener('click', () => {
    if (!imageDialog || !dialogImage) return;
    dialogImage.src = card.dataset.full;
    imageDialog.showModal();
  });
});

document.querySelector('.dialog-close')?.addEventListener('click', () => imageDialog?.close());
imageDialog?.addEventListener('click', (event) => {
  if (event.target === imageDialog) imageDialog.close();
});
