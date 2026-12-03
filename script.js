// Shared navigation and accessible case-study interactions. No framework required.
const menu = document.querySelector('#menu-icon');
const nav = document.querySelector('#navbar');
function closeMenu() {
  if (!menu || !nav) return;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
}
// Footer and back-to-top control.
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const topButton = document.querySelector('.back-top');
const sections = [...document.querySelectorAll('.case-section')];
const sectionLinks = [...document.querySelectorAll('.case-nav nav a')];
function updateScroll() {
  if (topButton) topButton.hidden = window.scrollY < 450;
  if (!sections.length) return;
  const threshold = (document.querySelector('.header')?.offsetHeight || 80) + 75;
  let current = sections[0];
  sections.forEach(section => { if (section.getBoundingClientRect().top <= threshold) current = section; });
  sectionLinks.forEach(link => {
    const active = link.getAttribute('href') === '#' + current.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateScroll, {passive:true});
window.addEventListener('resize', updateScroll);
updateScroll();
topButton?.addEventListener('click', () => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
// Original design artifacts can be opened in a keyboard-accessible dialog.
const dialog = document.querySelector('#image-dialog');
const dialogImage = document.querySelector('#dialog-img');
let previousFocus;
if (dialog && typeof dialog.showModal === 'function') {
  document.querySelectorAll('.image-zoom').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    previousFocus = link;
    dialogImage.src = link.href;
    dialogImage.alt = link.querySelector('img').alt;
    document.querySelector('#dialog-caption').textContent = dialogImage.alt;
    dialog.showModal();
    dialog.querySelector('.dialog-close').focus();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => previousFocus?.focus());
}
// Rotate the original three design titles, with no external library.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const roles = ['Interaction Designer', 'UX/UI Designer', 'Graphic Designer'];
const typed = [...document.querySelectorAll('.auto-type')];
let roleIndex = 0, count = roles[0].length, deleting = false, timer;
function animateTitle() {
  const word = roles[roleIndex];
  typed.forEach(el => {
    el.textContent = word.slice(0, count);
    el.parentElement.querySelector('.role-prefix').textContent = roleIndex === 0 ? 'I’m an ' : 'I’m a ';
  });
  if (!deleting && count === word.length) { deleting = true; timer = setTimeout(animateTitle, 1800); }
  else if (deleting && count === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; timer = setTimeout(animateTitle, 250); }
  else { count += deleting ? -1 : 1; timer = setTimeout(animateTitle, deleting ? 48 : 75); }
}
function startTitles() {
  clearTimeout(timer);
  if (!typed.length) return;
  if (motion.matches) { typed.forEach(el => { el.textContent = 'UX/UI Designer'; el.parentElement.querySelector('.role-prefix').textContent = 'I’m a '; }); return; }
  roleIndex = 0; count = roles[0].length; deleting = false; animateTitle();
}
startTitles();
motion.addEventListener('change', startTitles);
// Prepare a Gmail draft; the visitor reviews and sends it themselves.
const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('#form-status');
  const messageText = () => {
    const d = new FormData(form);
    return `From: ${d.get('name')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`;
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const url = new URL('https://mail.google.com/mail/');
    url.search = new URLSearchParams({view:'cm',fs:'1',to:'symariebagalso@gmail.com',su:data.get('subject'),body:messageText()});
    const a = document.createElement('a'); a.href = url.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.click();
    status.textContent = 'A Gmail draft was requested. Review it and press Send in Gmail. No message was sent by this site.';
  });
  document.querySelector('#download-message').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    const subject = new FormData(form).get('subject');
    const url = URL.createObjectURL(new Blob([`Subject: ${subject}\n${messageText()}`], {type:'text/plain'}));
    const a = document.createElement('a'); a.href = url; a.download = 'portfolio-contact-message.txt'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Message downloaded. No message has been sent.';
  });
}
