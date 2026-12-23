export type EventType = 'causerie' | 'atelier' | 'immersion' | 'sortie' | 'conte'

export interface SankofaEvent {
  id: string
  title: string
  type: EventType
  date: string // ISO
  dateLabel: string
  time: string
  place: string
  price: number // FCFA, 0 = entrée libre
  priceLabel?: string
  excerpt: string
  program: string[]
  image: string
  featured?: boolean
  past?: boolean
}

export const events: SankofaEvent[] = [
  {
    id: 'causerie-patrice-koffi',
    title: "Causerie littéraire avec Patrice Koffi",
    type: 'causerie',
    date: '2026-01-04',
    dateLabel: 'Dimanche 01 Déc. 2025',
    time: '14h00 — 17h00',
    place: 'Maison Sankofa — 166 Logements (Cité des Arts), Cocody, Abidjan',
    price: 0,
    priceLabel: 'Entrée libre',
    excerpt:
      "Comprenons pourquoi le parcours fait naître des conséquences personnelles, sociales et familiales. Autour de l'œuvre de Patrice Koffi, auteur ivoirien.",
    program: [
      'Lecture commentée par l\'auteur',
      'Échanges et conséquences personnelles',
      'Dédition et dédicace',
      'Networking littéraire',
    ],
    image: '/images/event-causerie.svg',
    featured: true,
    past: true,
  },
  {
    id: 'immersion-culture-dioula',
    title: "Immergez au cœur de la culture Dioula",
    type: 'immersion',
    date: '2026-02-21',
    dateLabel: 'Samedi 17 Oct. 2025',
    time: '15h00 — 17h00',
    place: 'Maison Sankofa — 166 Logements (Cité des Arts), Cocody, Abidjan',
    price: 5000,
    priceLabel: '5 000 FCFA',
    excerpt:
      "Parler une langue, c'est ouvrir une porte sur toute une culture. Aneleli d'apprentissage, devinettes et activités culturelles.",
    program: [
      'Aneleli d\'apprentissage de la langue dioula',
      'Devinettes et comptes dioulas',
      'Interprétation de la danse Léga',
      'Danses & rythmes — une immersion au cœur de la culture',
    ],
    image: '/images/event-dioula.svg',
    featured: true,
    past: true,
  },
  {
    id: 'reine-abla-pokou',
    title: "Voyez au cœur de l'histoire — Reine Abla Pokou",
    type: 'conte',
    date: '2026-03-14',
    dateLabel: 'Samedi 10 Oct. 2025',
    time: '14h00 — 17h00',
    place: 'Maison Sankofa — 166 Logements (Cité des Arts), Cocody, Abidjan',
    price: 10000,
    priceLabel: '10 000 FCFA — Couple : 20 000 FCFA',
    excerpt:
      'Théâtre-histoires : l\'histoire des Agnis-Baoulé du Royaume de Sannan, devinettes & comptes, chansons baoulé, danses et rythmes.',
    program: [
      'Théâtre-histoires : la fondation du royaume baoulé',
      'Devinettes & comptes du Royaume',
      'Chansons baoulé',
      'Danses & rythmes du pays',
    ],
    image: '/images/event-abla-pokou.svg',
    past: true,
  },
  {
    id: 'matinee-litteraire',
    title: "Matinée littéraire avec la plus jeune écrivaine ivoirienne",
    type: 'causerie',
    date: '2026-04-04',
    dateLabel: 'Samedi 03 Oct. 2025',
    time: '10h00 — 12h00',
    place: 'Maison Sankofa — 166 Logements (Cité des Arts), Cocody, Abidjan',
    price: 7500,
    priceLabel: 'Enfants : 7 500 FCFA · Adultes : 10 000 FCFA',
    excerpt:
      'Une matinée d\'inspiration avec la plus jeune écrivaine ivoirienne : lecture, échange autour du livre et atelier écriture pour les enfants.',
    program: [
      'Lecture par la jeune auteure',
      'Échange autour de l\'écriture',
      'Atelier écriture pour enfants',
      'Dédicace et photos',
    ],
    image: '/images/event-matinee.svg',
    past: true,
  },
  {
    id: 'chez-nous-pays',
    title: "Chez nous pays ! — vivez la Côte d'Ivoire autrement",
    type: 'immersion',
    date: '2026-12-26',
    dateLabel: 'Du 26 au 30 Déc. 2025',
    time: '18h30 — 23h30',
    place: 'Maison Sankofa — 166 Logements (Cité des Arts), Cocody, Abidjan',
    price: 25000,
    priceLabel: 'Tarif hebdo : 25 000 FCFA · Par jour : 5 000 FCFA',
    excerpt:
      '5 jours, 5 ambiances ! Sources les plaisirs nostalgiques au rythme de vos soirées favorites, dégustez des plats ivoiriens et apprenez à parler les langues de chez nous.',
    program: [
      'Soirées folklore — chanson traditionnelle',
      'Dégustation de plats ivoiriens',
      'Cours de langues ivoiriennes',
      '5 ambiances : 3 pays, 5 ambiances !',
    ],
    image: '/images/event-chez-nous.svg',
    featured: true,
  },
  {
    id: 'escapade-banco-velo',
    title: "Escapade verte — Le Banco à vélo",
    type: 'sortie',
    date: '2026-12-20',
    dateLabel: 'Dimanche 20 Déc. 2025',
    time: '07h30',
    place: 'Parc national du Banco, Abidjan',
    price: 10000,
    priceLabel: '10 000 FCFA',
    excerpt:
      'Parcours en forêt, immersion nature, halte détente au cœur du Banco et partie de l\'Échange convivial avec Maison Sankofa.',
    program: [
      'Parcours en forêt du Banco à vélo',
      'Immersion nature',
      'Halte détente au cœur du Banco',
      'Lecture de contes en plein air',
    ],
    image: '/images/event-banco.svg',
  },
]

export const useEvents = () => events
