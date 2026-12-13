export interface Outfit {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  rating: number;
  image: string;
}

export const outfits: Outfit[] = [
  {
    id: 1,
    name: "Royal Blue Sherwani",
    category: "Sherwani",
    occasion: "Wedding",
    price: 899,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 2,
    name: "Classic Black Tuxedo",
    category: "Tuxedo",
    occasion: "Party",
    price: 1299,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 3,
    name: "Elegant Silk Saree",
    category: "Saree",
    occasion: "Wedding",
    price: 799,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 4,
    name: "Designer Lehenga",
    category: "Lehenga",
    occasion: "Wedding",
    price: 1499,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1597983073493-88cd35cf93f2?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 5,
    name: "Premium Navy Suit",
    category: "Suit",
    occasion: "Formal",
    price: 999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 6,
    name: "Classic Anarkali",
    category: "Anarkali",
    occasion: "Party",
    price: 1099,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 7,
    name: "Traditional Kurta Set",
    category: "Kurta",
    occasion: "Festival",
    price: 599,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1597983073493-88cd35cf93f2?auto=format&fit=crop&w=800&q=80",
  },

  {
    id: 8,
    name: "Evening Party Gown",
    category: "Gown",
    occasion: "Party",
    price: 1199,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
  },
];