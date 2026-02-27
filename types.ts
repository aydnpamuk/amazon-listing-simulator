export type AmazonRegion = 'US' | 'UK' | 'DE' | 'FR' | 'IT' | 'ES' | 'JP' | 'AU' | 'TR';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface APlusImageItem {
  imageUrl: string;
  caption: string;
}

export interface ComparisonColumn {
  productName: string;
  imageUrl: string;
  values: string[];
}

export interface APlusModule {
  id: string;
  type: 'hero' | 'imageLeft' | 'imageRight' | 'multiImage' | 'comparison';
  headline: string;
  body: string;
  imageUrl?: string;
  images?: APlusImageItem[];
  comparisonFeatures?: string[];
  comparisonProducts?: ComparisonColumn[];
}

export interface ProductData {
  region: AmazonRegion;
  title: string;
  brand: string;
  price: string;
  originalPrice: string;
  rating: number;
  reviewCount: number;
  description: string;
  bullets: string[];
  specifications: { name: string; value: string }[];
  mainImage: string;
  imageMimeType?: string;
  thumbnails: string[];
  videoUrl?: string;
  variations: { name: string; value: string }[];
  aPlusContent: APlusModule[];
  breadcrumbs: BreadcrumbItem[];
  searchTerms: string;
}

export interface ImageEditRequest {
  base64Image: string;
  mimeType: string;
  prompt: string;
}

export interface TranslateResponse {
  title: string;
  description: string;
  bullets: string[];
}
