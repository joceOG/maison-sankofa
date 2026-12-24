export interface GalleryItem {
  id: string
  title: string
  category: 'Bibliothèque' | 'Espaces' | 'Jeux'
  description: string
  image: string
}

export const gallery: GalleryItem[] = [
  {
    id: 'espace-parole',
    title: "L'espace de parole",
    category: 'Espaces',
    description:
      "Fauteuils sankofa sculptés, djembé et bibliothèque : le cœur de la Maison, où l'on parle d'art, de culture et de société.",
    image: '/images/hero-real.png',
  },
  {
    id: 'bibliotheque',
    title: "La bibliothèque ivoirienne",
    category: 'Bibliothèque',
    description:
      "Plus de 200 ouvrages : Aya de Yopougon, histoire de la Côte d'Ivoire, albums jeunesse et contes.",
    image: '/images/photo-bibliotheque.svg',
  },
  {
    id: 'lecture-partagee',
    title: 'Lecture partagée',
    category: 'Bibliothèque',
    description:
      "Chaque semaine, les enfants découvrent les histoires qui parlent de nous, à voix haute et en famille.",
    image: '/images/photo-lecture.svg',
  },
  {
    id: 'awale',
    title: "L'awalé en bois massif",
    category: 'Jeux',
    description:
      "Le grand classique ivoirien : planche sculptée dans un bloc de bois massif, graines incluses — façonné par nos artisans.",
    image: '/images/produit-awale.svg',
  },
  {
    id: 'dames',
    title: "Le jeu de dames ivoirien",
    category: 'Jeux',
    description:
      "Plateau de dames deux tons, pions tournés à la main — le classique des réunions de famille.",
    image: '/images/produit-dames.svg',
  },
]

export const galleryCategories = ['Espaces', 'Bibliothèque', 'Jeux'] as const

export const useGallery = () => gallery
