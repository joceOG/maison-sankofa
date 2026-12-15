export interface GalleryItem {
  id: string
  title: string
  category: 'Espaces' | 'Jeux' | 'Lecture' | 'Événements' | 'Artisanat'
  description: string
  image: string
}

export const gallery: GalleryItem[] = [
  {
    id: 'salon-jeux',
    title: 'Le salon de jeux',
    category: 'Espaces',
    description:
      "Coussins kente et wax, tapis noir, table basse en bois brut : le cœur battant de la Maison, où l'on joue pieds nus.",
    image: '/images/photo-salon-jeux.svg',
  },
  {
    id: 'jeux-bois',
    title: 'Jeux traditionnels en bois',
    category: 'Jeux',
    description:
      "Awalé, dames, petits chevaux : tout le patrimoine ludique ivoirien façonné par des artisans d'Abidjan.",
    image: '/images/photo-jeux.svg',
  },
  {
    id: 'bibliotheque',
    title: "La bibliothèque ivoirienne",
    category: 'Lecture',
    description:
      "Plus de 200 ouvrages : Aya de Yopougon, histoire de la Côte d'Ivoire, albums jeunesse et contes.",
    image: '/images/photo-bibliotheque.svg',
  },
  {
    id: 'lecture-partagee',
    title: 'Lecture partagée',
    category: 'Lecture',
    description:
      "Chaque samedi, les enfants découvrent les histoires qui parlent de nous, à voix haute et en famille.",
    image: '/images/photo-lecture.svg',
  },
  {
    id: 'causerie-litteraire',
    title: 'Causerie littéraire',
    category: 'Événements',
    description:
      "Rencontres avec des auteurs ivoiriens : lectures commentées, échanges et dédicaces.",
    image: '/images/event-causerie.svg',
  },
  {
    id: 'immersion-dioula',
    title: 'Immersion culture dioula',
    category: 'Événements',
    description:
      "Langue, devinettes, comptes, danses et rythmes : une porte ouverte sur la culture dioula.",
    image: '/images/event-dioula.svg',
  },
  {
    id: 'theatre-abla-pokou',
    title: 'Théâtre-histoires — Reine Abla Pokou',
    category: 'Événements',
    description:
      "L'épopée des Agnis-Baoulé portée sur scène par nos conteurs.",
    image: '/images/event-abla-pokou.svg',
  },
  {
    id: 'escapade-banco',
    title: 'Escapade verte au Banco',
    category: 'Événements',
    description:
      "Vélo, forêt, halte détente et partie d'awalé en plein air au parc national du Banco.",
    image: '/images/event-banco.svg',
  },
  {
    id: 'event-matinee',
    title: 'Matinée littéraire des enfants',
    category: 'Événements',
    description:
      "La plus jeune écrivaine ivoirienne en lecture avec nos petits visiteurs.",
    image: '/images/event-matinee.svg',
  },
  {
    id: 'event-chez-nous',
    title: 'Chez nous pays !',
    category: 'Événements',
    description:
      "Cinq jours, cinq ambiances : folklore, plats ivoiriens et langues de chez nous.",
    image: '/images/event-chez-nous.svg',
  },
]

export const galleryCategories = ['Tout', 'Espaces', 'Jeux', 'Lecture', 'Événements', 'Artisanat']

export const useGallery = () => gallery
