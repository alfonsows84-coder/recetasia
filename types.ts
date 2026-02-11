
export type Screen = 'home' | 'plan' | 'recipes' | 'pantry' | 'list' | 'scanner' | 'import' | 'notifications' | 'settings' | 'recipe-detail' | 'auth';

export type MealTime = 'breakfast' | 'lunch' | 'dinner';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
}

export interface MealPlanEntry {
  recipeId?: string;
  customText?: string;
}

export interface WeeklyPlan {
  [dayIndex: number]: {
    breakfast?: MealPlanEntry;
    lunch?: MealPlanEntry;
    dinner?: MealPlanEntry;
  };
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  time: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  category: string;
  isFavorite?: boolean;
  tags: string[];
  appliances?: string[];
  mealTime?: 'Desayuno' | 'Comida' | 'Cena';
  ingredients: { name: string; amount: string; used?: boolean }[];
  steps: string[];
  nutritionalInfo?: {
    kcal: number;
    protein: string;
    carbs: string;
    fats: string;
  };
}

export interface PantryItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  buyDate: string;
  expiryDate: string;
  status: 'fresh' | 'warning' | 'critical';
  icon: string;
}

export interface MasterShopItem {
  id: string;
  name: string;
  quantity: string;
  completed: boolean;
  prices: {
    [marketName: string]: number;
  };
}

export interface ScannedTicket {
  id: string;
  date: string;
  store: string;
  itemsCount: number;
  total: number;
  thumbnail: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: string;
  completed: boolean;
  discountNote?: string;
}

export interface Supermarket {
  id: string;
  name: string;
  logo: string;
  subtotal: number;
  isBestOption?: boolean;
  items: ShoppingItem[];
}

export interface SupermarketComparison {
  name: string;
  logo: string;
  total: number;
  savings?: number;
}
