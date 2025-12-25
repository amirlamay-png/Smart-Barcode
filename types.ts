
export interface NutritionInfo {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  sugars: number;
  fiber: number;
  sodium: number;
}

export interface PriceComparison {
  storeName: string;
  price: string;
  link: string;
}

export interface Product {
  barcode: string;
  name: string;
  brand: string;
  description: string;
  origin: 'Egyptian' | 'Imported' | 'Other';
  manufacturer: string;
  imageUrl: string;
  ingredients: string[];
  allergens: string[];
  nutrition: NutritionInfo;
  averagePrice: string;
  comparisons: PriceComparison[];
  healthAnalysis: string;
  alternatives: { name: string; benefit: string }[];
}

export type ViewState = 'home' | 'scanning' | 'details' | 'history' | 'shopping-list';
