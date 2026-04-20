# Raj Singh — Portfolio (Static HTML/CSS/JS)

A static, framework-free version of the portfolio. No build step required.

## Files
- `index.html` — Home / hero
- `about.html` — Bio, education timeline, leadership
- `skills.html` — Tech stack & areas of interest
- `projects.html` — Selected projects
- `contact.html` — Contact info with copy-email button
- `css/styles.css` — Single stylesheet (cyber/dark theme)
- `js/main.js` — Sticky nav, mobile menu, active link, copy email

## Run locally
Just open `index.html` in your browser.

For best results (so internal links work cleanly), serve over a local HTTP server:

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then open http://localhost:8000

## Deploy
Drop the entire folder onto:
- Netlify (drag & drop)
- Vercel (`vercel --prod`)
- GitHub Pages (push to `gh-pages` branch)
- Any static host

## Customize
- Replace email `rajsingh.nitt@gmail.com` across the HTML files with your real one.
- Update text in any `.html` file directly.
- All colors live as CSS variables at the top of `css/styles.css` (`:root { ... }`).
