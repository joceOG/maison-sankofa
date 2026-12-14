export interface SankofaGame {
  id: string
  name: string
  origin: string
  category: 'jeu de société' | 'jeu traditionnel' | 'jeu de réflexion' | 'jeu en bois'
  ageLabel: string
  description: string
  image: string
  players: string
}

export const games: SankofaGame[] = [
  {
    id: 'awale',
    name: "L'Awalé",
    origin: 'Afrique de l\'Ouest — jeu ancestral',
    category: 'jeu traditionnel',
    ageLabel: 'Dès 6 ans',
    description:
      "Le célèbre jeu de seme ivoirien en bois massif. Un duel de calcul, d'anticipation et de tradition transmis de génération en génération. Nos awalés sont façonnés par des artisans locaux.",
    image: '/images/photo-jeux.svg',
    players: '2 joueurs',
  },
  {
    id: 'dames',
    name: 'Jeu de dames ivoirien',
    origin: 'Universel, revisité en bois local',
    category: 'jeu de société',
    ageLabel: 'Dès 6 ans',
    description:
      "Grand plateau de dames en bois massif deux tons, fabriqué à Abidjan. À jouer pieds nus sur les coussins wax, comme à la maison.",
    image: '/images/photo-jeux.svg',
    players: '2 joueurs',
  },
  {
    id: 'ludo',
    name: 'Petits chevaux (Ludo)',
    origin: 'Classique familial',
    category: 'jeu de société',
    ageLabel: 'Dès 4 ans',
    description:
      "Le jeu de parcours préféré des enfants, dans une boîte en bois gravée aux couleurs de la Maison. Des heures de rires en famille.",
    image: '/images/photo-jeux.svg',
    players: '2 à 4 joueurs',
  },
  {
    id: 'jeux-en-bois',
    name: 'Jeux d\'adresse en bois',
    origin: 'Artisanat ivoirien',
    category: 'jeu en bois',
    ageLabel: 'Dès 3 ans',
    description:
      "Casse-têtes, jeux d'adresse et mini-jeux sculptés dans l'iroko et l'acajou : la patience et la dextérité des grands-mères revisitées.",
    image: '/images/photo-jeux.svg',
    players: 'Solo ou duo',
  },
  {
    id: 'solo-consultation',
    name: 'Espace jeux & coussins',
    origin: "L'ambiance Maison Sankofa",
    category: 'jeu traditionnel',
    ageLabel: 'Tout public',
    description:
      "Un salon de jeux entièrement dédié : coussins kente et wax, tapis noir, tables basses en bois brut. On joue, on discute, on transmet.",
    image: '/images/photo-salon-jeux.svg',
    players: 'Groupes & familles',
  },
  {
    id: 'devinettes',
    name: 'Devinettes & comptes',
    origin: 'Traditions orales ivoiriennes',
    category: 'jeu de réflexion',
    ageLabel: 'Dès 5 ans',
    description:
      "Les devinettes et comptines de nos campagnes, animées par nos conteurs : un patrimoine oral qui s'apprécie en communauté.",
    image: '/images/photo-lecture.svg',
    players: 'Groupes',
  },
]

export const useGames = () => games
