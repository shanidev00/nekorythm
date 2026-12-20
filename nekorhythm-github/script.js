const button = document.querySelector('#language');
const elements = [...document.querySelectorAll('[data-fa]')];
const english = elements.map(el => el.textContent);
let persian = false;
button.addEventListener('click', () => {
  persian = !persian;
  document.documentElement.lang = persian ? 'fa' : 'en';
  document.documentElement.dir = persian ? 'rtl' : 'ltr';
  elements.forEach((el, i) => el.textContent = persian ? el.dataset.fa : english[i]);
  button.textContent = persian ? 'English' : 'فارسی';
});
