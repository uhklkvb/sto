import { Product, Shop } from "./types";

export const MOCK_SHOPS: Shop[] = [
  {
    id: "shop-1",
    name: "Artisan Marocain",
    description: "Le meilleur de l'artisanat traditionnel marocain, fait main avec passion.",
    logo: "https://picsum.photos/seed/artisan/200/200",
    banner: "https://picsum.photos/seed/artisan-banner/1200/400",
    ownerId: "user-2",
    category: "Artisanat"
  },
  {
    id: "shop-2",
    name: "Tech Hub Casablanca",
    description: "Gadgets et accessoires high-tech de dernière génération.",
    logo: "https://picsum.photos/seed/tech/200/200",
    banner: "https://picsum.photos/seed/tech-banner/1200/400",
    ownerId: "user-3",
    category: "Électronique"
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Pouf en Cuir Marron",
    description: "Pouf en cuir véritable de Marrakech, couture à la main.",
    price: 450,
    image: "https://picsum.photos/seed/pouf/600/600",
    category: "Maison",
    shopId: "shop-1"
  },
  {
    id: "prod-2",
    name: "Théière en Argent",
    description: "Théière traditionnelle ciselée, idéale pour le thé à la menthe.",
    price: 320,
    image: "https://picsum.photos/seed/teapot/600/600",
    category: "Cuisine",
    shopId: "shop-1"
  },
  {
    id: "prod-3",
    name: "Écouteurs Sans Fil Pro",
    description: "Réduction de bruit active et son haute fidélité.",
    price: 1200,
    image: "https://picsum.photos/seed/buds/600/600",
    category: "Électronique",
    shopId: "shop-2"
  }
];
