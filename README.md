# MattMoney static website

Files:
- `index.html` — website structure
- `style.css` — styling
- `script.js` — navigation, modal, calculator, and mailto form
- `assets/logo.png` — extracted logo

## Free hosting options

### Netlify Drag & Drop
1. Go to Netlify.
2. Add new site → Deploy manually.
3. Drag this whole folder into Netlify.
4. Netlify gives a free `.netlify.app` link.

### GitHub Pages
1. Create a GitHub repository.
2. Upload these files.
3. Go to Settings → Pages.
4. Source: deploy from branch → `main` → `/root`.
5. Save and wait for the free GitHub Pages link.

## Important note
The application form currently opens the user’s email app using `mailto:mattmoney218@gmail.com`. For real production leads, connect the form to Formspree, Netlify Forms, Supabase, Firebase, or a backend API later.
