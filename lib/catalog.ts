export type CategoryId =
  | "sofas"
  | "chairs"
  | "tables"
  | "beds"
  | "storage"
  | "lighting"
  | "plants"
  | "textiles";

export type Category = {
  id: CategoryId;
  name: string;
  blurb: string;
  tint: string;
};

export type Product = {
  slug: string;
  name: string;
  type: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  colour: string;
  swatch: string;
  isNew?: boolean;
  description: string;
  dimensions: string;
};

export const categories: Category[] = [
  { id: "sofas", name: "Sofas", blurb: "Sink in and stay a while", tint: "#e9e2d6" },
  { id: "chairs", name: "Chairs", blurb: "Seats for every corner", tint: "#dfe7df" },
  { id: "tables", name: "Tables", blurb: "Gather round", tint: "#efe4d4" },
  { id: "beds", name: "Beds", blurb: "Better sleep starts here", tint: "#e2e6ee" },
  { id: "storage", name: "Storage", blurb: "A place for everything", tint: "#ece6dc" },
  { id: "lighting", name: "Lighting", blurb: "Warm light, long evenings", tint: "#f3ead2" },
  { id: "plants", name: "Plants & pots", blurb: "Bring the outside in", tint: "#dbe8dc" },
  { id: "textiles", name: "Textiles", blurb: "Soft layers, cosy rooms", tint: "#f0dfdc" },
];

export const products: Product[] = [
  { slug: "lunden-3-seat-sofa", name: "LUNDEN", type: "3-seat sofa", category: "sofas", price: 549, oldPrice: 649, rating: 4.6, reviews: 312, colour: "Moss green", swatch: "#5f7a5a", description: "A deep, generous sofa with removable, washable covers and reversible back cushions that keep their shape for years.", dimensions: "W 218 × D 98 × H 83 cm" },
  { slug: "fjarn-2-seat-sofa", name: "FJÄRN", type: "2-seat sofa", category: "sofas", price: 379, rating: 4.4, reviews: 187, colour: "Oat beige", swatch: "#cbbfa8", isNew: true, description: "Compact and light on its feet, made for small living rooms and first apartments.", dimensions: "W 164 × D 88 × H 80 cm" },
  { slug: "bolstad-corner-sofa", name: "BOLSTAD", type: "Corner sofa, 5-seat", category: "sofas", price: 1099, rating: 4.7, reviews: 96, colour: "Charcoal", swatch: "#4a4b4f", description: "Modular corner sofa — add, remove or rearrange sections as your home changes.", dimensions: "W 286 × D 228 × H 85 cm" },
  { slug: "sova-armchair", name: "SOVA", type: "Armchair", category: "chairs", price: 199, rating: 4.5, reviews: 421, colour: "Poppy red", swatch: "#c8442f", description: "A curved armchair with a solid birch frame and a seat that hugs you back.", dimensions: "W 76 × D 80 × H 78 cm" },
  { slug: "kvist-dining-chair", name: "KVIST", type: "Dining chair", category: "chairs", price: 59, rating: 4.3, reviews: 988, colour: "Natural ash", swatch: "#d8c3a0", description: "Stackable solid ash chair. Simple, sturdy and made to be used every day.", dimensions: "W 44 × D 51 × H 80 cm" },
  { slug: "pilt-rocking-chair", name: "PILT", type: "Rocking chair", category: "chairs", price: 149, oldPrice: 179, rating: 4.8, reviews: 154, colour: "Black stained", swatch: "#2e2c2a", description: "A gentle rocker for slow mornings, with a woven paper-cord seat.", dimensions: "W 62 × D 92 × H 96 cm" },
  { slug: "ekholm-dining-table", name: "EKHOLM", type: "Extendable dining table", category: "tables", price: 329, rating: 4.6, reviews: 276, colour: "Oak veneer", swatch: "#b8925f", description: "Seats 4, extends to seat 6. The extra leaf stores neatly under the tabletop.", dimensions: "L 140/180 × W 84 × H 74 cm" },
  { slug: "rund-coffee-table", name: "RUND", type: "Coffee table", category: "tables", price: 89, rating: 4.2, reviews: 532, colour: "White", swatch: "#efede8", isNew: true, description: "Round coffee table with a hidden shelf for magazines and remotes.", dimensions: "Ø 80 × H 45 cm" },
  { slug: "stig-desk", name: "STIG", type: "Desk", category: "tables", price: 139, rating: 4.4, reviews: 640, colour: "Birch", swatch: "#dcc49a", description: "A clean-lined desk with cable management built into the back rail.", dimensions: "W 120 × D 60 × H 75 cm" },
  { slug: "dvala-bed-frame", name: "DVALA", type: "Bed frame, double", category: "beds", price: 299, rating: 4.5, reviews: 802, colour: "Light grey", swatch: "#b9bcc0", description: "Upholstered bed frame with a padded headboard. Slatted base included.", dimensions: "140 × 200 cm" },
  { slug: "mjuk-mattress", name: "MJUK", type: "Pocket-spring mattress", category: "beds", price: 399, oldPrice: 459, rating: 4.7, reviews: 1204, colour: "White", swatch: "#f4f3ef", description: "Medium-firm with individually wrapped springs that follow your body as you move.", dimensions: "140 × 200 × 26 cm" },
  { slug: "hylla-bookcase", name: "HYLLA", type: "Bookcase", category: "storage", price: 79, rating: 4.6, reviews: 2311, colour: "White", swatch: "#efede8", description: "The bookcase that does it all — adjustable shelves and endless ways to style.", dimensions: "W 80 × D 28 × H 202 cm" },
  { slug: "lada-chest-of-drawers", name: "LÅDA", type: "Chest of 6 drawers", category: "storage", price: 229, rating: 4.3, reviews: 389, colour: "Walnut effect", swatch: "#7a5638", description: "Smooth-running drawers with soft-close and an anti-tip fitting included.", dimensions: "W 120 × D 48 × H 78 cm" },
  { slug: "kub-shelving-unit", name: "KUB", type: "Shelving unit, 4×4", category: "storage", price: 119, rating: 4.7, reviews: 3120, colour: "Black-brown", swatch: "#3a302b", isNew: true, description: "Use it as a room divider, a bookcase or a display wall. Add inserts for doors and drawers.", dimensions: "W 147 × D 39 × H 147 cm" },
  { slug: "glod-pendant-lamp", name: "GLÖD", type: "Pendant lamp", category: "lighting", price: 49, rating: 4.5, reviews: 701, colour: "Opal white", swatch: "#f6f0e2", description: "Mouth-blown glass shade that spreads a soft, even light over the dining table.", dimensions: "Ø 38 cm" },
  { slug: "stråle-floor-lamp", name: "STRÅLE", type: "Floor lamp", category: "lighting", price: 69, oldPrice: 89, rating: 4.4, reviews: 455, colour: "Brass", swatch: "#c2a15a", description: "Adjustable reading lamp with a weighted base and a dimmer on the cord.", dimensions: "H 152 cm" },
  { slug: "tind-table-lamp", name: "TIND", type: "Table lamp", category: "lighting", price: 24.99, rating: 4.2, reviews: 980, colour: "Rattan", swatch: "#c79e64", description: "Hand-woven rattan shade that throws pretty patterns across the wall.", dimensions: "H 36 cm" },
  { slug: "gron-monstera", name: "GRÖN", type: "Potted plant, Monstera", category: "plants", price: 29.99, rating: 4.6, reviews: 310, colour: "Green", swatch: "#3f6b45", description: "An easy-going Monstera that loves bright, indirect light. Pot sold separately.", dimensions: "Ø 19 cm pot, H 70 cm" },
  { slug: "lera-plant-pot", name: "LERA", type: "Plant pot", category: "plants", price: 12.99, rating: 4.5, reviews: 640, colour: "Terracotta", swatch: "#c06a45", description: "Glazed inside, raw outside. Fits nursery pots up to 19 cm.", dimensions: "Ø 21 × H 19 cm" },
  { slug: "mosa-rug", name: "MOSA", type: "Rug, low pile", category: "textiles", price: 99, rating: 4.3, reviews: 270, colour: "Off-white/green", swatch: "#d7d9c8", isNew: true, description: "Hard-wearing, easy to vacuum and soft underfoot. Woven from recycled polyester.", dimensions: "170 × 240 cm" },
  { slug: "vav-throw", name: "VÄV", type: "Throw", category: "textiles", price: 19.99, rating: 4.7, reviews: 1120, colour: "Rust", swatch: "#b45a3c", description: "A chunky knit throw for the sofa, the bed, or wrapping yourself in on a Sunday.", dimensions: "130 × 170 cm" },
  { slug: "dun-cushion", name: "DUN", type: "Cushion", category: "textiles", price: 9.99, rating: 4.4, reviews: 860, colour: "Mustard", swatch: "#d3a33b", description: "Washed cotton cover with a feather-free filling. Zip it off and pop it in the wash.", dimensions: "50 × 50 cm" },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n);
}
