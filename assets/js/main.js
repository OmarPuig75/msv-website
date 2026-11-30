// My Soul Vibe — small interactions. No libraries needed.

// 1. Mobile menu
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();

// 2. "How it works" stepper: click a step to show its text and screen
(function () {
  const root = document.querySelector('[data-stepper]');
  if (!root) return;
  const items = [...root.querySelectorAll('.hiw-steps li')];
  const imgs = [...root.querySelectorAll('[data-step-img]')];
  const fill = root.querySelector('.hiw-track-fill');

  function show(i) {
    items.forEach((li, n) => {
      li.classList.toggle('is-active', n === i);
      li.querySelector('button').setAttribute('aria-expanded', String(n === i));
    });
    imgs.forEach((img, n) => img.classList.toggle('is-active', n === i));
    if (fill) fill.style.height = `${((i + 1) / items.length) * 100}%`;
  }
  items.forEach((li, i) => li.querySelector('button').addEventListener('click', () => show(i)));
})();

// 3. "How we measure EQ" tabs
(function () {
  const root = document.querySelector('[data-tabs]');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  const visuals = [...root.querySelectorAll('[data-tab-visual]')];

  function select(i, focus) {
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p, n) => { p.hidden = n !== i; });
    visuals.forEach((v, n) => v.classList.toggle('is-active', n === i));
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select((i + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
    });
  });
})();

// 4. Invest form: GitHub Pages can't receive form posts, so this opens
//    the visitor's email app with the message filled in.
(function () {
  const form = document.querySelector('.invest-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const to = form.dataset.email;
    const body =
      `${d.get('message')}\n\n— ${d.get('firstName')} ${d.get('lastName')}\n${d.get('email')}`;
    window.location.href =
      `mailto:${to}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
    const note = form.querySelector('.form-note');
    if (note) note.textContent = 'Your email app should open with your message ready to send.';
  });
})();

// 5. FAQ: only one answer open at a time.
//    Newer browsers do this natively via <details name="faq">; this covers older ones.
(function () {
  const items = [...document.querySelectorAll('.faq details')];
  items.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) items.forEach((o) => { if (o !== d) o.open = false; });
  }));
})();
