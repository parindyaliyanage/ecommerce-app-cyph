export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface DressStyle {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
}

export interface Color {
  id: number;
  name: string;
  hexCode: string;
}

export interface Size {
  id: number;
  name: string;
}
