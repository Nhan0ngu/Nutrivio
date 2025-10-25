// src/types/dish.ts

export type Dish = {
  id: string;
  name: string;
  desc?: string;
  image?: string;
  group: 'loss' | 'gain' | 'balance' | 'vegan';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt?: any;
  updatedAt?: any;
};
