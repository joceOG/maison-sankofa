# 🏛️ Maison Sankofa CI — Site web

Site de la **Maison Sankofa**, centre culturel et ludique à Angré 8e tranche, Cocody, Abidjan.
*« Sankofa » : transmettre hier, inventer demain.* — **Préserver · Transmettre · Anticiper**

## 🧱 Stack

- **Nuxt 4** (Vue 3) — aucune UI library externe
- **SCSS** avec design system maison (`app/assets/css/main.scss`, tokens `--msk-*`)
- Thème sombre par défaut (or/terracotta sur fond profond) + thème clair automatique
- Typographies : **Outfit** (titres) & **DM Sans** (corps)
- Données locales typées dans `app/data/` (aucun backend requis)

Architecture et composants inspirés du design system VALOREX (`--vx-*` → `--msk-*`).

## 🚀 Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## 📄 Pages

| Route | Contenu |
|---|---|
| `/` | Accueil : hero (espace de parole), espaces, aperçus boutique/bibliothèque/actualité, parcours, CTA |
| `/bibliotheque` | Ouvrages (BD, histoire, jeunesse…), filtres par catégorie |
| `/actualite` | Actualité : agenda culturel + journal de la Maison, réservation WhatsApp/téléphone |
| `/galerie` | Galerie photo, filtres par catégorie, visionneuse |
| `/contact` | Accès Angré, horaires, formulaire, FAQ |

## 🧩 Composants UI (`app/components/ui/`)

Primitives réutilisables avec props/slots : `MskButton`, `MskCard`, `MskBadge`, `MskTag`,
`MskAlert`, `MskDivider`, `MskSectionTitle`, `MskInput`, `MskTextarea`, `MskSelect`,
`MskAccordion`, `MskTabs`, `MskModal`, `MskTimeline`, `MskStat`, `MskSpinner`, `MskEmptyState`.

Composants métier : `EventCard`, `ProductCard`, `BookCard`, `CartDrawer`, `HeroSection`, `SpacesSection`, `CtaSection`,
plus `AppNavbar` / `AppFooter`.

## 🖼️ Images

Les visuels actuels sont des **illustrations SVG brandées** générées par `scripts/make-images.mjs`
(`node scripts/make-images.mjs` pour les régénérer).

Pour utiliser les **vraies photos** de la Maison Sankofa, déposez vos fichiers dans
`public/images/` avec ces noms (et remplacez l'extension `.svg` par la vôtre dans
`app/data/*.ts`, `HeroSection.vue` et `index.vue`) :

- `logo-sankofa` — logo officiel (navbar, footer, hero, favicon)
- `hero-salon` — fauteuils sankofa sculptés + djembé + étagères (hero accueil)
- `photo-bibliotheque` — étagère de livres (hero + bibliothèque)
- `photo-lecture` — lecture partagée (accueil)
- `event-causerie`, `event-dioula`, `event-abla-pokou`, `event-matinee`, `event-chez-nous`, `event-banco` — visuels d'événements

## 📞 Contact (configuré dans `nuxt.config.ts`)

- Téléphone / WhatsApp : **07 88 61 62 62**
- Instagram : [@maison_sankofa_ci](https://www.instagram.com/maison_sankofa_ci)
