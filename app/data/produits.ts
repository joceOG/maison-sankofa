export type ProductCategory = 'Bois' | 'Textile' | 'Accessoires' | 'Décor'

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

export const productCategories = ['Tout', 'Bois', 'Textile', 'Accessoires', 'Décor'] as const

export const products: SankofaProduct[] = [
  {
    id: 'tote-bag-akan',
    name: 'Tote bag Akan — Symboles de royauté',
    category: 'Textile',
    price: 5000,
    description:
      "Couronne d'or, tam-tam, peigne, oiseau sankofa et perles : les insignes du peuple Akan sérigraphiés sur toile écrue. Épaisses anses, format cabas.",
    image: '/images/sac-akan.png',
    stock: true,
    badge: 'Nouveau',
  },
  {
    id: 'tote-bag-malinke',
    name: 'Tote bag « Je suis Malinké »',
    category: 'Textile',
    price: 5000,
    description:
      "Le masque Malinké en bois doré et la fierté d'appartenance, sérigraphiés sur toile écrue. À porter chaque jour, en ville comme à la Maison.",
    image: '/images/sac-malinke.png',
    stock: true,
  },
  {
    id: 'tote-bag-bete',
    name: 'Tote bag « Je suis Bété »',
    category: 'Textile',
    price: 5000,
    description:
      "Le célèbre masque Bété, en bronze et bois patiné : l'identité assumée, sur une toile solide et épurée.",
    image: '/images/sac-bete.png',
    stock: true,
  },
  {
    id: 'tote-bag-nzema',
    name: 'Tote bag N’Zema',
    category: 'Textile',
    price: 5000,
    description:
      "Le symbole N'Zema gravé, signature culturelle du peuple Nzema — une toile écrue au dessin intemporel.",
    image: '/images/sac-nzima.png',
    stock: true,
  },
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
    category: 'Bois',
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
    category: 'Bois',
    price: 10000,
    description:
      "Plateau de dames deux tons, pions tournés à la main. Se plie pour se transporter — l'atelier dans le sac.",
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
      "Tressage de rafia naturel à l'anselage cuir. Rangez vos souvenirs — ou le linge — avec style.",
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
