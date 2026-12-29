// Two phones on one page. The one touched last gets the keyboard.
const phones = [...document.querySelectorAll('.phone')];
const forms = phones.map(p => bookform(p, p.dataset.mode));
phones.forEach(p => p.addEventListener('pointerdown', () => { LIVE = p; }, true));
LIVE = phones[0];

document.querySelectorAll('[data-again]').forEach(b => b.onclick = () => { forms[+b.dataset.again].restart(); LIVE = phones[+b.dataset.again]; });

const tabs = [...document.querySelectorAll('[data-tab]')], sections = [...document.querySelectorAll('main > section')];
tabs.forEach((b, i) => b.onclick = () => {
  tabs.forEach((x, n) => x.setAttribute('aria-selected', n === i));
  sections.forEach((s, n) => s.classList.toggle('on', n === i));
  LIVE = phones[i];
});

// the widths of the letters are only right once the font is there
document.fonts.ready.then(() => forms.forEach(f => f.restart()));
