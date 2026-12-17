const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const cookieNotice = document.getElementById('cookieNotice');
if (localStorage.getItem('virazh-cookie-accepted') === 'yes') cookieNotice.hidden = true;
document.getElementById('acceptCookies').addEventListener('click', () => {
  localStorage.setItem('virazh-cookie-accepted', 'yes');
  cookieNotice.hidden = true;
});

document.getElementById('leadForm').addEventListener('submit', event => {
  event.preventDefault();
  const status = document.querySelector('.form-success');
  status.textContent = 'Спасибо! Это демонстрационная форма — подключение отправки заявок будет выполнено на этапе разработки.';
  event.target.reset();
});
