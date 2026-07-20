export type Artwork = {
  slug: string;
  title: string;
  category: string;
  image: string;
  price: string;
  medium: string;
  dimensions: string;
  year: string;
  status: "Available" | "Reserved" | "Sold";
  description: string;
  featured?: boolean;
};

export const artist = {
  name: "Anaya Rao",
  studioName: "Anaya Rao Studio",
  email: "studio@anayarao.art",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  location: "Mumbai, India",
  instagram: "@anayaraostudio",
  statement:
    "Anaya creates contemporary paintings and works on paper that move between memory, landscape, botanical forms, and quiet interior emotion.",
  bio:
    "Her practice brings together layered pigment, charcoal lines, handmade paper, and open space. Each piece is made for collectors who value calm surfaces, tactile detail, and a direct relationship with the studio.",
};

export const artworks: Artwork[] = [
  {
    slug: "golden-horizon",
    title: "Golden Horizon",
    category: "Abstract",
    image: "/artworks/art1.jpg",
    price: "Rs. 12,000",
    medium: "Acrylic on Canvas",
    dimensions: "24 x 36 inches",
    year: "2026",
    status: "Available",
    featured: true,
    description:
      "A warm abstract composition that explores memory, light, and layered movement through expressive color and texture.",
  },
  {
    slug: "silent-bloom",
    title: "Silent Bloom",
    category: "Nature",
    image: "/artworks/art2.jpg",
    price: "Rs. 15,000",
    medium: "Oil on Canvas",
    dimensions: "30 x 40 inches",
    year: "2025",
    status: "Available",
    featured: true,
    description:
      "Inspired by nature and serenity, this painting celebrates stillness, growth, and gentle atmospheric depth.",
  },
  {
    slug: "whispers",
    title: "Whispers",
    category: "Contemporary",
    image: "/artworks/art3.jpg",
    price: "Rs. 18,000",
    medium: "Mixed Media",
    dimensions: "28 x 36 inches",
    year: "2026",
    status: "Available",
    featured: true,
    description:
      "A contemporary mixed-media work exploring silence, movement, and the emotional residue of everyday life.",
  },
  {
    slug: "autumn-light",
    title: "Autumn Light",
    category: "Landscape",
    image: "/artworks/art4.jpg",
    price: "Rs. 21,000",
    medium: "Acrylic Wash and Charcoal",
    dimensions: "32 x 44 inches",
    year: "2025",
    status: "Reserved",
    description:
      "A landscape-led abstraction with soft edges, earthen warmth, and a quiet late-afternoon glow.",
  },
  {
    slug: "soul-reflection",
    title: "Soul Reflection",
    category: "Portrait",
    image: "/artworks/art5.jpg",
    price: "Rs. 24,000",
    medium: "Charcoal and Acrylic on Canvas",
    dimensions: "30 x 42 inches",
    year: "2026",
    status: "Available",
    description:
      "A poetic portrait study balancing expressive linework with muted fields of color.",
  },
  {
    slug: "dreamscape",
    title: "Dreamscape",
    category: "Abstract",
    image: "/artworks/art3.jpg",
    price: "Rs. 16,000",
    medium: "Mixed Media on Paper",
    dimensions: "22 x 30 inches",
    year: "2024",
    status: "Sold",
    description:
      "A smaller work on paper with floating forms, delicate marks, and a dreamlike sense of space.",
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(artworks.map((artwork) => artwork.category))),
];

export const featuredArtworks = artworks.filter((artwork) => artwork.featured);
