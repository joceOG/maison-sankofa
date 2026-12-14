export interface SankofaBook {
  id: string
  title: string
  author?: string
  category: 'BD' | 'Histoire' | 'Jeunesse' | 'Roman' | 'Conte'
  ageLabel: string
  excerpt: string
  image?: string
}

export const books: SankofaBook[] = [
  {
    id: 'aya-yopougon',
    title: 'Aya de Yopougon',
    author: 'Marguerite Abouet & Clément Oubrerie',
    category: 'BD',
    ageLabel: 'Ados & adultes',
    excerpt:
      "La vie trépidante de Yopougon, quartier populaire d'Abidjan, à travers les aventures d'Aya et de ses amies. La BD ivoirienne culte, en plusieurs tomes.",
  },
  {
    id: 'histoire-cote-divoire',
    title: "L'histoire de la Côte d'Ivoire",
    author: 'Collectif',
    category: 'Histoire',
    ageLabel: 'Ados & adultes',
    excerpt:
      "Des royaumes akan aux indépendances : l'histoire de notre pays racontée avec clarté et fierté, pour comprendre d'où l'on vient.",
  },
  {
    id: 'labissa',
    title: 'Labissa — La bête qui gronde',
    author: 'Éditions Gecodia',
    category: 'Jeunesse',
    ageLabel: 'Dès 6 ans',
    excerpt:
      "Un album jeunesse ivoirien qui relie l'enfant à son terroir : villages, lagunes et légendes du pays.",
  },
  {
    id: 'akissi',
    title: 'Akissi',
    author: 'Marguerite Abouet',
    category: 'BD',
    ageLabel: 'Dès 6 ans',
    excerpt:
      "Les facéties d'une petite fille intrépide d'Abidjan. Une héroïne à laquelle tous nos enfants s'identifient.",
  },
  {
    id: 'cheveux-dor',
    title: 'Cheveux d\'or',
    author: 'Édition jeunesse ivoirienne',
    category: 'Jeunesse',
    ageLabel: 'Dès 5 ans',
    excerpt:
      "Un conte illustré sur l'estime de soi et la beauté au naturel, lu lors de nos matinées littéraires enfants.",
  },
  {
    id: 'le-complot',
    title: 'Le Complot',
    category: 'Roman',
    ageLabel: 'Adultes',
    excerpt:
      "Un roman ivoirien aux ressorts d'intrigue qui tient en haleine — une lecture qui débat de nos réalités sociales.",
  },
  {
    id: 'agogô',
    title: "Agogô — Le moment d'Agba in maga",
    category: 'Jeunesse',
    ageLabel: 'Dès 4 ans',
    excerpt:
      "L'histoire d'Agba, la tortue maligne du folklore ivoirien, adaptée pour les tout-petits en album coloré.",
  },
  {
    id: 'angbandi',
    title: "L'Angbandi",
    category: 'Conte',
    ageLabel: 'Dès 6 ans',
    excerpt:
      "Le recueil de contes angbandi : sagesse, ruses et morales de nos grands-mères, à redécouvrir en famille.",
  },
  {
    id: 'les-couleurs-de-mamie-wata',
    title: "Les couleurs de Mamie Wata",
    category: 'Jeunesse',
    ageLabel: 'Dès 5 ans',
    excerpt:
      "Un album sur la légendaire Mamie Wata, entre lagune Ébrié et imagination débordante.",
  },
  {
    id: 'apres-foster',
    title: 'Après Foster',
    author: 'Biographie',
    category: 'Roman',
    ageLabel: 'Ados & adultes',
    excerpt:
      "Un parcours de vie hors du commun, lu et commenté lors de nos causeries littéraires mensuelles.",
  },
  {
    id: 'les-lions-de-la-teranga',
    title: 'La leçon d\'Agba in maga',
    category: 'Conte',
    ageLabel: 'Dès 5 ans',
    excerpt:
      "Le classique du conte ivoirien : comment la tortue la plus lente du village déjoue les pièges du léopard.",
  },
  {
    id: 'mon-livre-vingt-cinq',
    title: '25 & le changement climatique',
    category: 'Jeunesse',
    ageLabel: 'Dès 7 ans',
    excerpt:
      "Un album jeunesse qui éveille les enfants au climat et à la protection de notre belle Côte d'Ivoire.",
  },
]

export const useBooks = () => books
