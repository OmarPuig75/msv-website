# My Soul Vibe website

Static marketing site for My Soul Vibe, built from the Figma file "MSV website".
Plain HTML, CSS and JavaScript. No build step, so GitHub Pages can serve it as is.

## Files
- `index.html` — home page (hero, How it works, banner, How we measure EQ, FAQ)
- `invest.html` — Invest with us page with contact form
- `assets/css/styles.css` — all styles (desktop first, mobile under 900px)
- `assets/js/main.js` — mobile menu, How it works steps, EQ tabs, invest form
- `assets/img`, `assets/icons` — images and icons exported from Figma

## Preview locally
    python3 -m http.server 8000
then open http://localhost:8000

## Still to do
- Replace the `[Draft]` FAQ answers in `index.html`
- Optional: add an investor inbox in `invest.html` (`data-email` on the form). Empty for now, so the email opens with no recipient filled in.
- Add the real App Store link (search for `TODO` in `index.html`)
- Add destinations for Contact, Privacy Policy and Terms of Service

## Fonts
The design uses Sabon Next and Helvetica Now. The site uses free Google Fonts
stand-ins: Libre Baskerville (serif) and Inter (sans).
