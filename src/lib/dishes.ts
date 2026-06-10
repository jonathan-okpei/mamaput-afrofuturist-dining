import jollof from "@/assets/dish-jollof.jpg";
import egusi from "@/assets/dish-egusi.jpg";
import suya from "@/assets/dish-suya.jpg";
import pepperSoup from "@/assets/dish-pepper-soup.jpg";
import amala from "@/assets/dish-amala.jpg";
import ofada from "@/assets/dish-ofada.jpg";
import native from "@/assets/dish-native.jpg";
import beansPlantain from "@/assets/dish-beans-plantain.jpg";
import spagChicken from "@/assets/dish-spag-chicken.jpg";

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
    name: "White Rice & Stew",
    tagline: "A timeless classic.",
    description: "Fluffy long-grain white rice paired with our slow-simmered tomato and red pepper stew, finished with assorted protein.",
    price: 12000,
    image: ofada,
    tags: ["Classic", "Comfort"],
    category: "Rice",
  },
  {
    id: "native",
    name: "Vegetable Soup",
    tagline: "Greens, deeply flavoured.",
    description: "A rich blend of ugu and waterleaf simmered with smoked fish, assorted meats and a whisper of palm oil.",
    price: 13500,
    image: native,
    tags: ["Greens", "Heritage"],
    category: "Soups",
  },
  {
    id: "beans-plantain",
    name: "Beans & Fried Plantain",
    tagline: "Comfort, in two colours.",
    description: "Slow-stewed honey beans in a smoky tomato base, served with sweet ripe plantain fried to a deep caramel.",
    price: 9500,
    image: beansPlantain,
    tags: ["Comfort", "Classic"],
    category: "Signatures",
  },
  {
    id: "spag-chicken",
    name: "Jollof Spaghetti & Grilled Chicken",
    tagline: "A Lagos weekend on a plate.",
    description: "Smoky tomato-pepper spaghetti tossed in our house jollof base, served with marinated grilled chicken and sautéed peppers.",
    price: 11500,
    image: spagChicken,
    tags: ["Crowd favourite", "Grill"],
    category: "Signatures",
  },
];

export const formatNGN = (n: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
