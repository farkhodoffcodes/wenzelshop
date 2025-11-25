import { ClothingCategory, ClothingItem } from './types';

// Mock Data mimicking a conceptual brand
export const CLOTHING_ITEMS: ClothingItem[] = [
  // TOPS
  { id: 't1', name: 'WASHED TEE', category: ClothingCategory.TOP, color: '#1a1a1a', price: 85, vibe_keywords: ['grunge', 'dark'], texture: 'cotton' },
  { id: 't2', name: 'RAW HOODIE', category: ClothingCategory.TOP, color: '#5d5d5d', price: 120, vibe_keywords: ['distressed', 'street'], texture: 'fleece' },
  { id: 't3', name: 'ACID L/S', category: ClothingCategory.TOP, color: '#e3dac9', price: 95, vibe_keywords: ['vintage', 'soft'], texture: 'cotton' },
  { id: 't4', name: 'TAC VEST', category: ClothingCategory.TOP, color: '#2b3a42', price: 150, vibe_keywords: ['tech', 'armor'], texture: 'nylon' },
  { id: 't5', name: 'MESH TANK', category: ClothingCategory.TOP, color: '#ffffff', price: 60, vibe_keywords: ['sport', 'skin'], texture: 'nylon' },

  // BOTTOMS
  { id: 'b1', name: 'PARA PANT', category: ClothingCategory.BOTTOM, color: '#f0f0f0', price: 180, vibe_keywords: ['volume', 'tech'], texture: 'nylon' },
  { id: 'b2', name: 'WORN DENIM', category: ClothingCategory.BOTTOM, color: '#2f4050', price: 210, vibe_keywords: ['classic', 'rough'], texture: 'denim' },
  { id: 'b3', name: 'WIDE TRSRS', category: ClothingCategory.BOTTOM, color: '#000000', price: 160, vibe_keywords: ['formal', 'noir'], texture: 'wool' },
  { id: 'b4', name: 'MOTO LTHR', category: ClothingCategory.BOTTOM, color: '#111111', price: 450, vibe_keywords: ['speed', 'punk'], texture: 'leather' },
  
  // SHOES
  { id: 's1', name: 'RUNNER V3', category: ClothingCategory.SHOES, color: '#dddddd', price: 350, vibe_keywords: ['sport', 'dad'], texture: 'leather' },
  { id: 's2', name: 'CMBT DERBY', category: ClothingCategory.SHOES, color: '#111111', price: 290, vibe_keywords: ['heavy', 'steel'], texture: 'leather' },
  { id: 's3', name: 'TABI BOOT', category: ClothingCategory.SHOES, color: '#5c4033', price: 420, vibe_keywords: ['art', 'earth'], texture: 'leather' },
  { id: 's4', name: 'TECH SNDL', category: ClothingCategory.SHOES, color: '#333333', price: 180, vibe_keywords: ['gorp', 'strap'], texture: 'nylon' },
];

export const INITIAL_OUTFIT = {
  top: CLOTHING_ITEMS[0],
  bottom: CLOTHING_ITEMS[5], // First bottom (adjusted index because we added items)
  shoes: CLOTHING_ITEMS[9], // First shoe
  accessory: null,
};

// Dreamy Indie Pop / Summer Festival Vibe (Empire of the Sun style)
export const MUSIC_URL = "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3";