export type ProductCategory = 'Bois' | 'Textile' | 'Jeux' | 'Accessoires' | 'Décor'

export interface SankofaProduct {
  id: string
  name: string
  category: ProductCategory
  price: number // FCFA
  oldPrice?: number
  description: string
  image: string
  stock: boolean
  badge?: 'Nouveau' | 'Populaire' | 'Édition limitée'
}

export const productCategories = ['Tout', 'Bois', 'Textile', 'Jeux', 'Accessoires', 'Décor'] as const

export const products: SankofaProduct[] = [
  {
    id: 'porte-cle-bois',
    name: "Porte-clé africain en bois",
    category: 'Bois',
    price: 2000,
    description:
      "Petit porte-clé sculpté à la main dans du bois d'iroko, aux motifs adinkra. Le souvenir discret de la Maison, à offrir partout.",
    image: '/images/produit-porte-cle.svg',
    stock: true,
    badge: 'Populaire',
  },
  {
    id: 'tshirt-sankofa',
    name: "T-shirt Maison Sankofa",
    category: 'Textile',
    price: 12000,
    description:
      "Coton peigné 100 %, sérigraphie or du logo Sankofa. Devise au dos : Préserver · Transmettre · Anticiper. Tailles S à XXL.",
    image: '/images/produit-tshirt.svg',
    stock: true,
    badge: 'Nouveau',
  },
  {
    id: 'awale-massif',
    name: "Awalé en bois massif",
    category: 'Jeux',
    price: 15000,
    oldPrice: 18000,
    description:
      "Le grand classique : planche d'awalé sculptée dans un bloc de bois massif, graines incluses. Entièrement fait main.",
    image: '/images/produit-awale.svg',
    stock: true,
    badge: 'Populaire',
  },
  {
    id: 'dames-ivoirien',
    name: "Jeu de dames ivoirien",
    category: 'Jeux',
    price: 10000,
    description:
      "Plateau de dames deux tons, pions tournés à la main. Se plie pour se transporter — l'espace jeux dans le sac.",
    image: '/images/produit-dames.svg',
    stock: true,
  },
  {
    id: 'tambour-parlant',
    name: "Tambour parlant miniature",
    category: 'Bois',
    price: 18000,
    description:
      "Miniature jouable du tambour parlant : iroko et peau de chèvre tendue. Le rythme des grands-mères sur une étagère.",
    image: '/images/produit-tambour.svg',
    stock: true,
    badge: 'Édition limitée',
  },
  {
    id: 'statuette-sankofa',
    name: "Statuette Sankofa",
    category: 'Bois',
    price: 25000,
    description:
      "L'oiseau qui se retourne vers son héritage, sculpté pièce unique. Une présence forte pour le bureau ou le salon.",
    image: '/images/produit-statuette.svg',
    stock: true,
    badge: 'Édition limitée',
  },
  {
    id: 'bracelet-akan',
    name: "Bracelet perles akan",
    category: 'Accessoires',
    price: 3500,
    description:
      "Perles d'argile traditionnelles aux couleurs de la terre ivoirienne. Montage élastique, taille unique.",
    image: '/images/produit-bracelet.svg',
    stock: true,
  },
  {
    id: 'sac-wax',
    name: "Sac en tissu wax",
    category: 'Textile',
    price: 8000,
    description:
      "Cabas cousu à Abidjan en wax authentique, doublure coton, poche intérieure. Il porte les livres comme le marché.",
    image: '/images/produit-sac-wax.svg',
    stock: true,
    badge: 'Nouveau',
  },
  {
    id: 'echarpe-kente',
    name: "Écharpe kente",
    category: 'Textile',
    price: 6000,
    description:
      "Tissage kente aux bandes or et indigo, finitions frangées. Se porte au cou ou en ceinture sur le boubou.",
    image: '/images/produit-echarpe.svg',
    stock: true,
  },
  {
    id: 'panier-rafia',
    name: "Panier tressé artisanal",
    category: 'Accessoires',
    price: 5000,
    description:
      "Tressage de rafia naturel à l'anselage cuir. Rangez les jeux de la maison — ou le linge — avec style.",
    image: '/images/produit-panier.svg',
    stock: true,
  },
  {
    id: 'cadre-adinkra',
    name: "Cadre adinkra gravé",
    category: 'Décor',
    price: 7000,
    description:
      "Cadre photo en bois gravé de symboles adinkra, pour vos souvenirs de famille. Format 10×15 cm.",
    image: '/images/produit-cadre.svg',
    stock: true,
  },
  {
    id: 'mug-sankofa',
    name: "Mug Sankofa",
    category: 'Accessoires',
    price: 5000,
    description:
      "Céramique noire mate, emblème doré de la Maison et devise. Le café du matin avec un peu de sagesse.",
    image: '/images/produit-mug.svg',
    stock: false,
  },
]

export const useProducts = () => products

export const formatFcfa = (n: number) => `${n.toLocaleString('fr-FR')} FCFA`
