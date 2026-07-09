import type {
  NavigationItem,
  Product,
  ShopFilter,
  SocialLink,
  Story,
} from "@/types/site";

export const navigation: NavigationItem[] = [
  { label: "New", href: "#new" },
  { label: "Origins", href: "#origins" },
  { label: "Green Coffee", href: "#green-coffee" },
  { label: "Buyers", href: "#buyers" },
  { label: "Events", href: "#events" },
  { label: "Operations", href: "#operations" },
  { label: "Contact", href: "#contact" },
];

export const shopFilters: ShopFilter[] = [
  {
    label: "Origin",
    description: "Traceable lots from Gulmi's hill farms.",
    icon: "origin",
  },
  {
    label: "Taste",
    description: "Citrus, caramel, cacao, and floral cups.",
    icon: "taste",
  },
  {
    label: "Processing",
    description: "Washed, honey, natural, and micro-lot prep.",
    icon: "processing",
  },
  {
    label: "Varietal",
    description: "Arabica selections suited to Nepal's mid-hills.",
    icon: "varietal",
  },
  {
    label: "Brand",
    description: "Roasted and packed for Gulmi Coffee partners.",
    icon: "brand",
  },
];

export const products: Product[] = [
  {
    name: "Gulmi Gold Arabica Beans",
    roast: "Specialty Roast",
    origin: "Gulmi, Nepal",
    taste: "Orange, caramel",
    processing: "Washed",
    varietal: "Bourbon",
    brand: "Gulmi Coffee",
    price: "$24",
    bagTone: "charcoal",
  },
  {
    name: "Madane Honey Process Roast",
    roast: "Honey Micro-Lot",
    origin: "Madane Hills",
    taste: "Malt, peach",
    processing: "Honey",
    varietal: "Caturra",
    brand: "Gulmi Coffee",
    price: "$29",
    bagTone: "parchment",
  },
  {
    name: "Ruru Valley Dark Roast",
    roast: "Espresso Roast",
    origin: "Ruru Valley",
    taste: "Cacao, spice",
    processing: "Natural",
    varietal: "Typica",
    brand: "Gulmi Coffee",
    price: "$26",
    bagTone: "forest",
  },
];

export const stories: Story[] = [
  {
    title: "Harvest Days In The Gulmi Hills",
    summary:
      "Our field team works with smallholder farms to hand-select ripe cherries, protect shade trees, and keep every lot traceable from slope to roastery.",
    image: "/images/harvest.jpg",
    imageAlt: "Coffee harvest in green hills",
  },
  {
    title: "Roasting For Clarity And Sweetness",
    summary:
      "Small-batch roast curves are built around Gulmi's bright acidity, soft cacao body, and clean caramel finish for wholesale buyers and cafes.",
    image: "/images/roasting.jpg",
    imageAlt: "Freshly roasted coffee beans leaving a roaster",
  },
  {
    title: "Nepal Coffee Day Cupping Notes",
    summary:
      "This season's cupping table points toward honeyed citrus, toasted almond, and a long chocolate finish across our washed and honey lots.",
    image: "/images/coffee-day.jpg",
    imageAlt: "Illustrated coffee cup with beans",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
];
