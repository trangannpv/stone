const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-menu');
const backToTop = document.querySelector('.back-to-top');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menu.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menu.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

function updateChrome() {
  const scrolled = window.scrollY > 70;
  header.classList.toggle('fixed', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 700);
}

window.addEventListener('scroll', updateChrome, { passive: true });
updateChrome();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px' });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.dataset.alt;
    lightboxCaption.textContent = item.dataset.alt;
    lightbox.showModal();
  });
});

lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

const quoteForm = document.querySelector('#quote-form');
const formNote = document.querySelector('#form-note');

quoteForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const text = [
    'YÊU CẦU BÁO GIÁ TRÀNG AN STONE',
    `Họ tên: ${data.get('name')}`,
    `Điện thoại: ${data.get('phone')}`,
    `Hạng mục: ${data.get('category')}`,
    `Nội dung: ${data.get('message') || 'Chưa bổ sung'}`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(text);
    formNote.textContent = 'Đã sao chép nội dung. Đang mở Zalo để anh/chị gửi cho Tràng An Stone.';
    formNote.classList.add('success');
  } catch {
    formNote.textContent = 'Zalo đang được mở. Anh/chị vui lòng gửi nội dung yêu cầu trực tiếp trong cuộc trò chuyện.';
  }

  setTimeout(() => window.open('https://zalo.me/0817723535', '_blank', 'noopener'), 250);
});

document.querySelector('#year').textContent = new Date().getFullYear();
