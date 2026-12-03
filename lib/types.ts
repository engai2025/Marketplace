export const categorySlugs = ["phones", "computers", "tablets", "audio", "wearables", "accessories"] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export type ColorOption = {
  name: string;
  hex: string;
};

export type CatalogImage = {
  src: string;
  alt: string;
};

export type Variant = {
  id: string;
  sku: string;
  color: string;
  colorHex: string;
  size: string;
  stock: number;
};

export type Spec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  details: string;
  price: number;
  compareAtPrice?: number;
  category: CategorySlug;
  optionLabel: string;
  colors: ColorOption[];
  sizes: string[];
  variants: Variant[];
  images: CatalogImage[];
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  createdAt: string;
  specs: Spec[];
  materials: string;
  care: string;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type SortKey = "featured" | "relevance" | "newest" | "price-asc" | "price-desc";

export type Availability = "all" | "in" | "out";

export type CatalogQuery = {
  q?: string;
  category?: CategorySlug;
  colors: string[];
  sizes: string[];
  min?: number;
  max?: number;
  availability: Availability;
  sort: SortKey;
  page: number;
};

export type ShippingMethod = "standard" | "express";

export type CartLineInput = {
  variantId: string;
  quantity: number;
};

export const countries = ["United States", "Canada", "United Kingdom"] as const;

export type Country = (typeof countries)[number];

export type Address = {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: Country;
  phone: string;
};

export type SavedAddress = Address & {
  id: string;
  isDefault: boolean;
};

export type Profile = {
  name: string;
  email: string;
  phone: string;
};

export type OrderItem = {
  variantId: string;
  productSlug: string;
  productName: string;
  variantLabel: string;
  sku: string;
  image: string;
  imageAlt: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type PlacedOrder = {
  number: string;
  createdAt: string;
  email: string;
  shippingMethod: ShippingMethod;
  address: Address;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  discountCode: string | null;
  shipping: number;
  total: number;
  payment: {
    provider: "demo";
    simulated: true;
    status: "not_charged";
  };
};
