# Site de Johanne CHIEU, sophrologue

Site vitrine de Sophro-Qi JC (Le Plessis-Robinson), fait avec Astro et Tailwind, hébergé sur Vercel.
Domaine : https://www.johannechieu.com

## Lancer le site en local

```sh
npm ci        # installe les dépendances (une seule fois)
npm run dev   # lance le site sur http://localhost:4321
```

## Où modifier quoi

- Pages : `src/pages/` (accueil, à propos, sophrologie, accompagnements, modalités, contact, mentions légales)
- Menu : `src/components/Navigation.astro`
- Formulaire de contact (EmailJS) : `src/components/ContactForm.jsx`
- Structure commune et balises `<head>` : `src/layouts/Layouts.astro`
- Images : `public/images/`
