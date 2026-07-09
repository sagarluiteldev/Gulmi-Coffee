export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type ShopFilter = {
  label: string;
  description: string;
  icon: "origin" | "taste" | "processing" | "varietal" | "brand";
};

export type Product = {
  name: string;
  roast: string;
  origin: string;
  taste: string;
  processing: string;
  varietal: string;
  brand: string;
  price: string;
  bagTone: "charcoal" | "parchment" | "forest";
};

export type Story = {
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "youtube" | "linkedin";
};
