// Génère les visuels SVG illustrés de la Maison Sankofa (placeholders brandés,
// remplaçables par les vraies photos dans public/images/).
import { writeFileSync, mkdirSync } from 'node:fs'

mkdirSync('public/images', { recursive: true })

const C = {
  bg: '#12100c',
  bg2: '#1a160f',
  gold: '#d4a017',
  goldL: '#eabf4b',
  terra: '#b5541c',
  cream: '#f3ecdd',
  cream2: '#c9bfa8',
}

// Bande kente décorative
const kente = (y, w, h = 26) => `
  <g opacity="0.75">
    <rect x="0" y="${y}" width="${w}" height="${h}" fill="#241a08"/>
    ${Array.from({ length: Math.ceil(w / 30) }, (_, i) => {
      const x = i * 30
      return `
      <rect x="${x}" y="${y}" width="12" height="${h}" fill="${C.gold}" opacity="0.85"/>
      <rect x="${x + 12}" y="${y}" width="6" height="${h}" fill="${C.terra}" opacity="0.9"/>
      <rect x="${x + 20}" y="${y}" width="3" height="${h}" fill="${C.cream}" opacity="0.5"/>
      <rect x="${x + 24}" y="${y}" width="6" height="${h}" fill="#3a2a10"/>`
    }).join('')}
  </g>`

// Petits losanges akan en fond
const diamonds = (w, h) => `
  <g opacity="0.06" fill="${C.gold}">
    ${Array.from({ length: 40 }, (_, i) => {
      const x = (i % 8) * (w / 8) + w / 16
      const y = Math.floor(i / 8) * (h / 5) + h / 10
      return `<path d="M${x} ${y - 18} L${x + 14} ${y} L${x} ${y + 18} L${x - 14} ${y} Z"/>`
    }).join('')}
  </g>`

function visual({ w = 1200, h = 800, icon, title, sub, file }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="g1" cx="80%" cy="0%" r="90%">
      <stop offset="0%" stop-color="${C.terra}" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="90%">
      <stop offset="0%" stop-color="${C.gold}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="${C.bg}"/>
  <rect width="${w}" height="${h}" fill="url(#g1)"/>
  <rect width="${w}" height="${h}" fill="url(#g2)"/>
  ${diamonds(w, h - 40)}
  <circle cx="${w / 2}" cy="${h * 0.4}" r="${Math.min(w, h) * 0.21}" fill="none" stroke="${C.gold}" stroke-width="2.5" opacity="0.9"/>
  <circle cx="${w / 2}" cy="${h * 0.4}" r="${Math.min(w, h) * 0.245}" fill="none" stroke="${C.gold}" stroke-width="1" opacity="0.4"/>
  <text x="${w / 2}" y="${h * 0.4}" font-size="${Math.min(w, h) * 0.19}" text-anchor="middle" dominant-baseline="central">${icon}</text>
  <text x="${w / 2}" y="${h * 0.68}" font-family="Georgia, 'Times New Roman', serif" font-size="${w * 0.045}" font-weight="bold" fill="${C.cream}" text-anchor="middle" letter-spacing="2">${title}</text>
  <text x="${w / 2}" y="${h * 0.745}" font-family="Georgia, serif" font-size="${w * 0.026}" font-style="italic" fill="${C.cream2}" text-anchor="middle" letter-spacing="4">${sub}</text>
  <text x="${w / 2}" y="${h * 0.8}" font-family="Georgia, serif" font-size="${w * 0.02}" fill="${C.gold}" text-anchor="middle" letter-spacing="6">MAISON SANKOFA · ANGRÉ, ABIDJAN</text>
  ${kente(h - 26, w)}
</svg>`
  writeFileSync(`public/images/${file}`, svg.trim())
  console.log('✓', file)
}

const banner = ({ w = 1200, h = 675, icon, title, sub, file }) =>
  visual({ w, h, icon, title, sub, file })

// --- Visuels d'ambiance (photos attendues) ---
visual({
  icon: '🎲',
  title: 'La ludothèque en bois massif',
  sub: 'AWALÉ · DAMES · PETITS CHEVAUX',
  file: 'photo-jeux.svg',
})
visual({
  icon: '📚',
  title: "La bibliothèque ivoirienne",
  sub: 'AYA DE YOPOUGON · HISTOIRE · CONTES',
  file: 'photo-bibliotheque.svg',
})
visual({
  icon: '🧎',
  title: "Le salon de jeux & coussins wax",
  sub: 'UN FOYER DU PATRIMOINE À ANGRÉ',
  file: 'photo-salon-jeux.svg',
})
visual({
  icon: '📖',
  title: 'Lecture & transmission',
  sub: 'DES HISTOIRES QUI PARLENT DE NOUS',
  file: 'photo-lecture.svg',
})

// --- Visuels d'événements (format bannière 16:9) ---
banner({
  icon: '🎤',
  title: 'Causerie littéraire',
  sub: 'AVEC PATRICE KOFFI · DIMANCHE 14H',
  file: 'event-causerie.svg',
})
banner({
  icon: '🫖',
  title: 'Immersion culture dioula',
  sub: 'LANGUE · DEVINETTES · DANSES & RYTHMES',
  file: 'event-dioula.svg',
})
banner({
  icon: '👑',
  title: "Reine Abla Pokou — Théâtre-histoires",
  sub: "L'HISTOIRE DES AGNIS-BAOULÉ",
  file: 'event-abla-pokou.svg',
})
banner({
  icon: '✍️',
  title: 'Matinée littéraire enfants',
  sub: 'AVEC LA PLUS JEUNE ÉCRIVAINE IVOIRIENNE',
  file: 'event-matinee.svg',
})
banner({
  icon: '🥁',
  title: 'Chez nous pays ! — 5 jours, 5 ambiances',
  sub: 'FOLKLORE · PLATS IVOIRIENS · LANGUES',
  file: 'event-chez-nous.svg',
})
banner({
  icon: '🚲',
  title: 'Escapade verte — Le Banco à vélo',
  sub: 'FORÊT · NATURE · JEUX EN PLEIN AIR',
  file: 'event-banco.svg',
})

// --- Visuels produits (mini e-commerce) ---
const product = ({ icon, title, sub, file }) =>
  visual({ w: 900, h: 900, icon, title, sub, file })

product({ icon: '🔑', title: 'Porte-clé africain en bois', sub: 'SCULPTÉ À LA MAIN', file: 'produit-porte-cle.svg' })
product({ icon: '👕', title: 'T-shirt Maison Sankofa', sub: 'COTON · SÉRIGRAPHIE OR', file: 'produit-tshirt.svg' })
product({ icon: '🎲', title: 'Awalé en bois massif', sub: "FAÇONNÉ PAR NOS ARTISANS", file: 'produit-awale.svg' })
product({ icon: '♟️', title: 'Jeu de dames ivoirien', sub: 'BOIS DEUX TONS', file: 'produit-dames.svg' })
product({ icon: '🥁', title: 'Tambour parlant miniature', sub: 'CUIR & IROKO', file: 'produit-tambour.svg' })
product({ icon: '🗿', title: 'Statuette Sankofa', sub: 'BOIS SCULPTÉ · PIÈCE UNIQUE', file: 'produit-statuette.svg' })
product({ icon: '📿', title: 'Bracelet perles akan', sub: 'PERLES D\'ARGILE', file: 'produit-bracelet.svg' })
product({ icon: '👜', title: 'Sac en tissu wax', sub: 'COUSU À ABIDJAN', file: 'produit-sac-wax.svg' })
product({ icon: '🧣', title: 'Écharpe kente', sub: 'TISSAGE TRADITIONNEL', file: 'produit-echarpe.svg' })
product({ icon: '🧺', title: 'Panier tressé artisanal', sub: 'ALAFIA · RAFIA', file: 'produit-panier.svg' })
product({ icon: '🖼️', title: 'Cadre adinkra gravé', sub: 'DÉCOR MURAL', file: 'produit-cadre.svg' })
product({ icon: '☕', title: 'Mug Sankofa', sub: 'CÉRAMIQUE · DEVISE', file: 'produit-mug.svg' })
