import { LucideIcon } from 'lucide-react';

export type Mood = 'Zen Flow' | 'Power Lunch' | 'Cheat Day' | 'Quick Fix' | 'Adventurous';

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  icon: string; // Lucide icon name
}

export interface CookingStep {
  title: string;
  instruction: string;
  duration?: number; // in minutes
  isCritical?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: number;
  calories: number;
  difficulty: 'Easy' | 'Medium' | 'Chef Mode';
  mood: Mood;
  ingredients: Ingredient[];
  steps: CookingStep[];
  tags: string[];
}
