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
    // A visual can serve several tabs (data-tab-visual="2 3"); its cards with
    // data-for show only on their own tab, so switching between them moves just the cards.
    visuals.forEach((v) => v.classList.toggle('is-active', v.dataset.tabVisual.split(' ').includes(String(i))));
    root.querySelectorAll('[data-for]').forEach((c) => c.classList.toggle('is-shown', c.dataset.for === String(i)));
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

// 5. FAQ accordion: smooth open/close, only one answer open at a time.
(function () {
  const items = [...document.querySelectorAll('.faq details')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.4, 0, .2, 1)';
  const DURATION = 350;

  function animate(d, opening) {
    const panel = d.querySelector('.faq-answer');
    if (d._anim) d._anim.cancel();
    if (reduce.matches) { d.open = opening; return; }
    const start = opening ? 0 : panel.offsetHeight;
    if (opening) d.open = true;
    const end = opening ? panel.scrollHeight : 0;
    d.classList.toggle('is-closing', !opening);
    d._anim = panel.animate(
      [{ height: start + 'px', opacity: opening ? 0 : 1 }, { height: end + 'px', opacity: opening ? 1 : 0 }],
      { duration: DURATION, easing: EASE }
    );
    d._anim.onfinish = () => {
      d._anim = null;
      d.classList.remove('is-closing');
      if (!opening) d.open = false;
    };
  }

  items.forEach((d) => {
    d.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      const opening = !d.open || d.classList.contains('is-closing');
      if (opening) items.forEach((o) => { if (o !== d && o.open && !o.classList.contains('is-closing')) animate(o, false); });
      animate(d, opening);
    });
  });
})();

// 6. Hero layout on desktop: place the app screens so their top 75% shows in the
//    first view (bottom 25% below the fold), then center the intro copy between
//    the navigation bar and the screens, nudged slightly low so it looks centered.
//    Neither space goes below the design's 103px gap.
(function () {
  const hero = document.querySelector('.hero');
  const intro = hero && hero.querySelector('.hero-intro');
  const gallery = hero && hero.querySelector('.hero-gallery');
  const img = gallery && gallery.querySelector('img');
  if (!intro || !img) return;
  const desktop = window.matchMedia('(min-width: 900px)');
  const MIN_GAP = 103;
  const VISIBLE = 0.75;
  // Text with this much air reads as sitting high when mathematically centered,
  // so the copy drops a little below center.
  const OPTICAL_DROP = 24;
  const bar = document.querySelector('.header-inner');

  function place() {
    if (!desktop.matches) { hero.style.paddingTop = gallery.style.marginTop = ''; return; }
    // Measure from the bottom of the visible nav bar, not the header's padded box.
    const heroTop = hero.getBoundingClientRect().top + window.scrollY;
    const navBottom = (bar ? bar.getBoundingClientRect().bottom : heroTop) + window.scrollY;
    const galleryTop = window.innerHeight - img.getBoundingClientRect().height * VISIBLE;
    const space = galleryTop - navBottom - intro.offsetHeight; // total empty space to share
    const above = space / 2 + OPTICAL_DROP;                       // copy sits a touch low
    const below = Math.max(MIN_GAP, Math.round(space - above));
    hero.style.paddingTop = Math.max(MIN_GAP, Math.round(above - (heroTop - navBottom))) + 'px';
    gallery.style.marginTop = below + 'px';
  }
  place();
  window.addEventListener('resize', place);
  window.addEventListener('load', place); // fonts and images can shift the text first
})();

// 7. Main navigation: highlight the link for the section you're viewing.
//    A section counts as current once its top passes 40% of the way down the window;
//    at the very bottom of the page the last section wins.
(function () {
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const pairs = links
    .map((a) => ({ a, el: document.getElementById(a.getAttribute('href').slice(1)) }))
    .filter((p) => p.el);
  if (!pairs.length) return;

  function setActive(a) {
    links.forEach((l) => l.classList.toggle('is-active', l === a));
  }
  function update() {
    const line = window.innerHeight * 0.4;
    let current = pairs[0];
    pairs.forEach((p) => { if (p.el.id !== 'top' && p.el.getBoundingClientRect().top <= line) current = p; });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = pairs[pairs.length - 1];
    setActive(current.a);
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', update);
  links.forEach((a) => a.addEventListener('click', () => setActive(a)));
  update();
})();
