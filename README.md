# TRIMIDA website

React + Vite + Tailwind CSS v4 + React Router. Bilingual (EN / SL).

    npm install
    npm run dev      # local development
    npm run build    # production build in dist/ (static; needs SPA fallback to index.html)

## Structure
- `src/index.css` – design tokens (brand colours, Poppins, shadows) in `@theme`
- `src/i18n/` – `en.js` / `sl.js` copy (from the services .docx), contact details, language context
- `src/assets/logo/` – approved logo artwork extracted unmodified from the brand PDF (primary, horizontal, wordmark, symbol, monogram)
- `src/components/brand/` – logo, peak-field pattern, pyramid tiers, layered peaks, diagonal grid
- `src/components/ui|layout|sections/` – reusable building blocks
- `src/pages/` – Home, About, Services, Contact, NotFound

## Notes
- Contact form opens a prepared email to info@trimida.net (no backend). Swap `ContactForm.jsx` submit for an API/form service if desired.
- Hosting: configure rewrites of all paths to `/index.html`.
