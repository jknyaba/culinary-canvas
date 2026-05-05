import { Recipe } from '../types';

export const RECIPIES: Recipe[] = [
  {
    id: '1',
    title: 'Midnight Miso Ramen',
    description: 'A deep, savory broth with silky noodles and a perfectly jammy egg. The ultimate comfort food.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop',
    prepTime: 45,
    calories: 620,
    difficulty: 'Medium',
    mood: 'Zen Flow',
    tags: ['Japanese', 'Comfort', 'Soup'],
    ingredients: [
      { name: 'Miso Paste', amount: '3', unit: 'tbsp', icon: 'Soup' },
      { name: 'Ramen Noodles', amount: '2', unit: 'packs', icon: 'Wheat' },
      { name: 'Eggs', amount: '2', unit: 'large', icon: 'Egg' },
      { name: 'Spring Onions', amount: '2', unit: 'stalks', icon: 'Leaf' },
      { name: 'Garlic', amount: '3', unit: 'cloves', icon: 'Zap' },
    ],
    steps: [
      { 
        title: 'Prepare the Broth', 
        instruction: 'In a large pot, sauté minced garlic until fragrant. Add 1L of water and dashi powder, bring to a simmer.',
        duration: 10
      },
      { 
        title: 'The Jammy Egg', 
        instruction: 'Boil water in a separate small pot. Carefully lower eggs and cook for exactly 6 minutes and 30 seconds.',
        duration: 7,
        isCritical: true
      },
      { 
        title: 'Assemble', 
        instruction: 'Whisk miso paste into the broth (do not boil after adding miso). Pour over cooked noodles and top with egg.',
        duration: 5
      }
    ]
  },
  {
    id: '2',
    title: 'Neon Avocado Toast',
    description: 'Upgrade your brunch with pickled onions, chili flakes, and a squeeze of lime on sourdough.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop',
    prepTime: 10,
    calories: 320,
    difficulty: 'Easy',
    mood: 'Quick Fix',
    tags: ['Brunch', 'Vegan', 'Healthy'],
    ingredients: [
      { name: 'Avocado', amount: '1', unit: 'ripe', icon: 'Citrus' },
      { name: 'Sourdough', amount: '2', unit: 'slices', icon: 'Utensils' },
      { name: 'Chili Flakes', amount: '1', unit: 'tsp', icon: 'Flame' },
      { name: 'Lime', amount: '1/2', unit: 'fruit', icon: 'Sun' },
    ],
    steps: [
      { 
        title: 'Toast the Bread', 
        instruction: 'Toast sourdough slices until golden brown and slightly charred at the edges.',
        duration: 3
      },
      { 
        title: 'Smash & Season', 
        instruction: 'In a bowl, mash avocado with lime juice, salt, and pepper. Spread generously over toast.',
        duration: 4
      },
      { 
        title: 'Final Touches', 
        instruction: 'Top with pickled onions, chili flakes, and a drizzle of olive oil.',
        duration: 2
      }
    ]
  }
];
