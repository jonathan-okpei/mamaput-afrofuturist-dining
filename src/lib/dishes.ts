import jollof from "@/assets/dish-jollof.jpg";
import egusi from "@/assets/dish-egusi.jpg";
import suya from "@/assets/dish-suya.jpg";
import pepperSoup from "@/assets/dish-pepper-soup.jpg";
import amala from "@/assets/dish-amala.jpg";
import ofada from "@/assets/dish-ofada.jpg";
import native from "@/assets/dish-native.jpg";

export type Dish = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // NGN
  image: string;
  tags: string[];
  category: "Signatures" | "Soups" | "Grill" | "Rice";
};

export const DISHES: Dish[] = [
  {
    id: "jollof",
    name: "Smoked Party Jollof",
    tagline: "The original Lagos flame.",
    description: "Long-grain rice slow-cooked in a clarified pepper base over wood fire, finished with garden herbs and palm-roasted shrimp.",
    price: 12500,
    image: jollof,
    tags: ["Chef's pick", "Smoke", "Pepper"],
    category: "Rice",
  },
  {
    id: "egusi",
    name: "Egusi & Pounded Yam",
    tagline: "A village classic, plated quiet.",
    description: "Melon seed stew simmered with bitter leaf, smoked goat shoulder and dried fish; served with hand-pounded white yam.",
    price: 14000,
    image: egusi,
    tags: ["Heritage", "Spoon-tender"],
    category: "Signatures",
  },
  {
    id: "amala",
    name: "Amala, Ewedu & Gbegiri",
    tagline: "Yoruba soul, on a black plate.",
    description: "Smooth yam-flour amala paired with silken ewedu and gbegiri bean soup, finished with assorted slow-braised meats.",
    price: 13500,
    image: amala,
    tags: ["Tradition", "Yoruba"],
    category: "Signatures",
  },
  {
    id: "suya",
    name: "Aged Suya Skewers",
    tagline: "Smoke, peanut, fire.",
    description: "28-day aged sirloin rubbed in our family yaji blend, grilled over mango wood, with red onion and roasted scotch bonnet.",
    price: 11000,
    image: suya,
    tags: ["Grill", "Spice"],
    category: "Grill",
  },
  {
    id: "pepper-soup",
    name: "Catfish Pepper Soup",
    tagline: "Liquid warmth.",
    description: "Whole catfish poached in a broth of uziza, ehuru and uda — clean, bracing, restorative.",
    price: 10500,
    image: pepperSoup,
    tags: ["Broth", "Healing"],
    category: "Soups",
  },
  {
    id: "ofada",
    name: "Ofada & Ayamase",
    tagline: "Native rice, green fire.",
    description: "Locally milled brown ofada rice steamed in banana leaf, served with our slow-fried green pepper ayamase and assorted protein.",
    price: 12000,
    image: ofada,
    tags: ["Local", "Heat"],
    category: "Rice",
  },
  {
    id: "native",
    name: "Banga Native Soup",
    tagline: "Delta in a bowl.",
    description: "Niger Delta palm-fruit soup with prawn, periwinkle and beletete leaf — paired with starch or fresh fish.",
    price: 13500,
    image: native,
    tags: ["Coastal", "Palm"],
    category: "Soups",
  },
];

export const formatNGN = (n: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
