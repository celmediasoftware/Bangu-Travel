# Bantu Global Experience — Website

A static, fully responsive website for Bantu Global Experience (Pty) Ltd,
built from the company profile brochure. No build step, no backend, no
external image dependencies — just three files.

## Files
- `index.html` — all page content and structure
- `styles.css` — design system (colours, type, layout, components)
- `script.js` — nav behaviour, scroll reveal, mobile menu, contact form
- `assets/logo.png` — the company logo, cropped from the brochure

## Editing content
All text lives directly in `index.html` (services, values, mission,
contact details) — open it in any text editor and update in place.

To change the phone numbers, email or address, search for them in
`index.html` (they appear in the nav, the contact section and the
footer) and update all three tel:/mailto:/maps links together.

## Deploying
This is a plain static site, so it can be hosted anywhere in minutes:

**Netlify / Vercel (drag & drop)**
1. Go to app.netlify.com/drop (or vercel.com/new)
2. Drag this whole folder in
3. Done — you get a live URL immediately

**GitHub Pages**
1. Push this folder to a GitHub repo
2. Settings → Pages → Deploy from branch → `main` / root
3. Your site is live at `https://<username>.github.io/<repo>`

**Any regular web host (cPanel, etc.)**
Upload the folder contents to `public_html` (or equivalent) via FTP/SFTP.

## Contact form
The "Send a travel brief" form has no backend — submitting it opens the
visitor's email app with a pre-filled message addressed to
bantuglobalexperience@gmail.com. To capture submissions instead (e.g. into
a spreadsheet or CRM), swap the form's JS handler in `script.js` for a
service like Formspree, Netlify Forms, or a custom API endpoint.
