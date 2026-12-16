export interface SankofaPost {
  slug: string
  title: string
  category: 'Patrimoine' | 'Littérature' | 'Culture' | 'Actualité'
  date: string // ISO
  dateLabel: string
  readingTime: string
  excerpt: string
  image: string
  content: string[] // paragraphes
}

export const posts: SankofaPost[] = [
  {
    slug: 'sankofa-signification',
    title: 'Sankofa : revenir chercher son héritage pour avancer',
    category: 'Patrimoine',
    date: '2026-12-01',
    dateLabel: '1er décembre 2025',
    readingTime: '4 min',
    excerpt:
      "Pourquoi « Sankofa » ? Retour sur le symbole adinkra de l'oiseau qui se retourne, et sur ce qu'il dit de notre rapport au patrimoine ivoirien.",
    image: '/images/photo-salon-jeux.svg',
    content: [
      "Dans la culture akan, le Sankofa est représenté par un oiseau dont le corps regarde devant lui tandis que la tête se retourne vers un œuf porté sur son dos. L'œuf, c'est l'héritage : ce que nos aînés ont semé et qu'il ne faut pas abandonner derrière soi.",
      "Littéralement, Sankofa signifie « revenir et le prendre » : si tu oublies ce qui t'a construit, reviens le chercher. Ce n'est pas une nostalgie du passé — c'est une méthode pour bâtir l'avenir.",
      "C'est cet équilibre que la Maison Sankofa cultive à Angré : l'awalé qui enseigne le calcul et la patience, le livre qui relie l'enfant à son terroir, la langue qui ouvre une porte sur toute une culture.",
      "Préserver. Transmettre. Anticiper. Trois verbes qui résument la devise de la Maison : garder vivant l'héritage, le passer aux plus jeunes, et l'utiliser pour inventer demain.",
    ],
  },
  {
    slug: 'awale-ecole-calcul',
    title: "L'awalé, une école du calcul et de la patience",
    category: 'Culture',
    date: '2026-11-18',
    dateLabel: '18 novembre 2025',
    readingTime: '5 min',
    excerpt:
      "Plus qu'un jeu de société : comment l'awalé transmet la logique, l'anticipation et le respect à ceux qui y jouent.",
    image: '/images/photo-jeux.svg',
    content: [
      "Deux rangées de douze alvéoles, quelques graines, deux joueurs assis face à face : l'awalé paraît simple. Il est redoutable.",
      "Chaque coup oblige à compter, anticiper deux ou trois mouvements à l'avance, et respecter le rythme de l'adversaire. Les anciens le disaient déjà : l'awalé apprend l'enfant à réfléchir avant d'agir.",
      "Dans nos salons de jeux, on voit chaque semaine des enfants qui arrivent distraits et repartent concentrés. Le jeu fait son œuvre — sans écran, sans bruit, avec le sourire.",
      "Venez essayer : notre collection de jeux accueille débutants et vieux joueurs, et nos habitués donnent volontiers la leçon.",
    ],
  },
  {
    slug: 'lire-cote-divoire-enfants',
    title: "Faire lire la Côte d'Ivoire à nos enfants",
    category: 'Littérature',
    date: '2026-11-05',
    dateLabel: '5 novembre 2025',
    readingTime: '4 min',
    excerpt:
      "Aya de Yopougon, Akissi, Labissa... nos conseils pour construire une petite bibliothèque ivoirienne à la maison.",
    image: '/images/photo-bibliotheque.svg',
    content: [
      "Un enfant qui lit des histoires où il se reconnaît lit plus, et mieux. C'est toute la force de la littérature ivoirienne jeunesse : nos quartiers, nos plats, nos langues, nos rires y sont déjà.",
      "Pour les tout-petits, commencez par les albums illustrés : Agogô, Akissi, les comptes de nos campagnes. Pour les ados : Aya de Yopougon est une entrée irrésistible dans la BD africaine.",
      "Et pour toute la famille, les ouvrages d'histoire de la Côte d'Ivoire racontent, loin des manuels, le voyage de nos peuples et de nos royaumes.",
      "Notre bibliothèque à Angré prêt sur place et oriente chaque lecteur selon son âge et sa curiosité. Passez nous voir !",
    ],
  },
  {
    slug: 'causerie-litteraire-rituel',
    title: 'La causerie littéraire, un rituel qui crée du lien',
    category: 'Actualité',
    date: '2026-10-22',
    dateLabel: '22 octobre 2025',
    readingTime: '3 min',
    excerpt:
      "Chaque mois, un auteur ivoirien s'assied face au public de la Maison. Voici pourquoi ces moments comptent.",
    image: '/images/event-causerie.svg',
    content: [
      "Une causerie, ce n'est pas une conférence. Ici, l'auteur ne fait pas cours : il raconte, il écoute, il répond.",
      "Avec Patrice Koffi, nous avons compris que le public d'Angré voulait du vrai dialogue — sur son parcours, ses doutes, ses sujets et ce que l'écriture change dans une vie.",
      "Entrée libre, café de chez nous, questions ouvertes : la causerie devient un rituel du quartier, où les lecteurs retrouvent leurs voisins.",
      "Le prochain rendez-vous est toujours sur notre agenda. Venez poser vos questions !",
    ],
  },
  {
    slug: 'parler-une-langue-ouvrir-une-porte',
    title: 'Parler une langue, c\'est ouvrir une porte sur toute une culture',
    category: 'Culture',
    date: '2026-10-10',
    dateLabel: '10 octobre 2025',
    readingTime: '4 min',
    excerpt:
      "Devinettes, comptes, danses et rythmes : retour sur nos immersions culturelles dioula et baoulé.",
    image: '/images/event-dioula.svg',
    content: [
      "« Parler une langue, c'est ouvrir une porte sur toute une culture. » C'est la conviction qui guide nos ateliers d'immersion.",
      "Une langue n'est pas qu'un vocabulaire : c'est une manière de saluer, de raconter, de deviner, de chanter. Nos ateliers font donc bouger le corps autant que la tête — danses et rythmes compris.",
      "Les enfants adorent les devinettes dioulas ; les parents repartent souvent avec des souvenirs de leur village.",
      "Prochaine immersion : le dioula, puis le baoulé. Suivez l'agenda !",
    ],
  },
  {
    slug: 'premiere-escapade-banco',
    title: 'Notre première escapade verte au Banco à vélo',
    category: 'Actualité',
    date: '2026-12-20',
    dateLabel: '20 décembre 2025',
    readingTime: '3 min',
    excerpt:
      "Une matinée de vélo sous la canopée, une halte détente et une partie d'awalé en plein air : récit de l'escapade.",
    image: '/images/event-banco.svg',
    content: [
      "À 7h30, les vélos sont prêts à l'entrée du parc national du Banco. Objectif : traverser la forêt en s'arrêtant autant que nécessaire.",
      "Immersion nature, oiseaux, sentiers humides : le Banco rappelle à quel point la nature ivoirienne est proche de la ville.",
      "Halte détente au cœur du parcours : awalé et devinettes sur l'herbe, comme une extension de notre collection de jeux hors des murs.",
      "Prochaine escapade à venir — pensez à réserver, les places en vélo partent vite !",
    ],
  },
]

export const postCategories = ['Tout', 'Patrimoine', 'Littérature', 'Culture', 'Actualité']

export const usePosts = () => posts
