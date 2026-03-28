export interface PhotoDetail {
  url: string;
  alt: string;
}

export interface ProductSpec {
  [category: string]: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  series: string;
  category: string;
  slug: string; // URL-friendly ID
  description: string;
  image: string;
  altImages?: string[];
  specs: ProductSpec;
  highlights: string[];
  variants?: string[]; // e.g. ["32 inch", "43 inch", "55 inch"]
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  description: string;
  brands: string[];
  filterOptions: {
    label: string;
    options: string[];
  }[];
}
