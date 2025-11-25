export enum ClothingCategory {
  TOP = 'TOP',
  BOTTOM = 'BOTTOM',
  SHOES = 'SHOES',
  ACCESSORY = 'ACCESSORY'
}

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  color: string; // Hex code for 3D model
  price: number;
  texture?: string; // Roughness/metalness preset
  vibe_keywords: string[];
}

export interface OutfitState {
  top: ClothingItem;
  bottom: ClothingItem;
  shoes: ClothingItem;
  accessory: ClothingItem | null;
}

export interface VibeAnalysis {
  title: string;
  description: string;
  score: number;
}