export interface GalleryItem {
  id: string
  title: string
  category: 'Collection' | 'Espaces' | 'Jeux'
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
    id: 'statuette-sankofa',
    title: 'Statuette Sankofa',
    category: 'Collection',
    description:
      "L'oiseau qui se retourne vers son héritage, sculpté pièce unique dans le bois par nos artisans — l'emblème de la Maison.",
    image: '/images/produit-statuette.svg',
  },
  {
    id: 'embleme-sankofa',
    title: "L'emblème de la Maison",
    category: 'Collection',
    description:
      "L'arbre à palabres et le cercle de discussion, en or sur fond noir : le symbole Sankofa qui nous accueille.",
    image: '/images/logo-sankofa.svg',
  },
  {
    id: 'tambour-parlant',
    title: 'Tambour parlant',
    category: 'Collection',
    description:
      "Iroko et peau de chèvre tendue : le rythme des grands-mères, sculpté pièce unique.",
    image: '/images/produit-tambour.svg',
  },
  {
    id: 'cadre-adinkra',
    title: 'Cadre adinkra gravé',
    category: 'Collection',
    description:
      "Bois gravé des symboles adinkra, pour encadrer nos souvenirs de famille.",
    image: '/images/produit-cadre.svg',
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

export const galleryCategories = ['Espaces', 'Collection', 'Jeux'] as const

export const useGallery = () => gallery
