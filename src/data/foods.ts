export type FoodGroup = 'grains' | 'proteins' | 'dairy' | 'fruits' | 'vegetables' | 'fats';

export interface Food {
  id: string;
  name: string;
  emoji: string;
  group: FoodGroup;
  calories: number;
  tip: string;
}

export const FOOD_GROUPS: Record<FoodGroup, { label: string; color: string; emoji: string; bg: string }> = {
  grains:     { label: 'Grains & Carbs',  color: '#eab308', emoji: '🌾', bg: 'rgba(234,179,8,0.15)' },
  proteins:   { label: 'Proteins',         color: '#ef4444', emoji: '🥩', bg: 'rgba(239,68,68,0.15)' },
  dairy:      { label: 'Dairy',            color: '#60a5fa', emoji: '🥛', bg: 'rgba(96,165,250,0.15)' },
  fruits:     { label: 'Fruits',           color: '#f97316', emoji: '🍎', bg: 'rgba(249,115,22,0.15)' },
  vegetables: { label: 'Vegetables',       color: '#22c55e', emoji: '🥦', bg: 'rgba(34,197,94,0.15)' },
  fats:       { label: 'Fats & Oils',      color: '#a78bfa', emoji: '🫒', bg: 'rgba(167,139,250,0.15)' },
};

export const FOODS: Food[] = [
  // Grains
  { id: 'rice',     name: 'Rice',         emoji: '🍚', group: 'grains',     calories: 206, tip: 'A staple carbohydrate providing energy' },
  { id: 'bread',    name: 'Bread',        emoji: '🍞', group: 'grains',     calories: 79,  tip: 'Whole grain bread adds fibre to your diet' },
  { id: 'pasta',    name: 'Pasta',        emoji: '🍝', group: 'grains',     calories: 220, tip: 'Great energy source before sports' },
  { id: 'corn',     name: 'Corn',         emoji: '🌽', group: 'grains',     calories: 132, tip: 'Contains vitamins B & C' },
  { id: 'oats',     name: 'Oats',         emoji: '🥣', group: 'grains',     calories: 166, tip: 'Rich in fibre, keeps you full longer' },
  // Proteins
  { id: 'chicken',  name: 'Chicken',      emoji: '🍗', group: 'proteins',   calories: 239, tip: 'Lean protein for muscle building' },
  { id: 'eggs',     name: 'Eggs',         emoji: '🥚', group: 'proteins',   calories: 78,  tip: 'Complete protein with all amino acids' },
  { id: 'beans',    name: 'Beans',        emoji: '🫘', group: 'proteins',   calories: 127, tip: 'Plant protein rich in iron & fibre' },
  { id: 'fish',     name: 'Fish',         emoji: '🐟', group: 'proteins',   calories: 136, tip: 'Omega-3 fatty acids for brain health' },
  { id: 'nuts',     name: 'Nuts',         emoji: '🥜', group: 'proteins',   calories: 828, tip: 'Healthy fats and protein packed snack' },
  // Dairy
  { id: 'milk',     name: 'Milk',         emoji: '🥛', group: 'dairy',      calories: 149, tip: 'Calcium for strong bones and teeth' },
  { id: 'cheese',   name: 'Cheese',       emoji: '🧀', group: 'dairy',      calories: 402, tip: 'Good source of calcium and protein' },
  { id: 'yogurt',   name: 'Yogurt',       emoji: '🍦', group: 'dairy',      calories: 100, tip: 'Probiotics for a healthy gut' },
  // Fruits
  { id: 'apple',    name: 'Apple',        emoji: '🍎', group: 'fruits',     calories: 95,  tip: 'Vitamins C & A, great for immunity' },
  { id: 'banana',   name: 'Banana',       emoji: '🍌', group: 'fruits',     calories: 89,  tip: 'Quick energy and potassium' },
  { id: 'mango',    name: 'Mango',        emoji: '🥭', group: 'fruits',     calories: 99,  tip: 'Vitamins A & C, antioxidants' },
  { id: 'orange',   name: 'Orange',       emoji: '🍊', group: 'fruits',     calories: 62,  tip: 'High vitamin C boosts immunity' },
  { id: 'watermel', name: 'Watermelon',   emoji: '🍉', group: 'fruits',     calories: 86,  tip: 'Hydrating and rich in lycopene' },
  // Vegetables
  { id: 'spinach',  name: 'Spinach',      emoji: '🥬', group: 'vegetables', calories: 23,  tip: 'Iron and folate powerhouse' },
  { id: 'carrot',   name: 'Carrot',       emoji: '🥕', group: 'vegetables', calories: 25,  tip: 'Beta-carotene for eye health' },
  { id: 'broccoli', name: 'Broccoli',     emoji: '🥦', group: 'vegetables', calories: 55,  tip: 'Vitamin K and C, cancer-fighting antioxidants' },
  { id: 'potato',   name: 'Sweet Potato', emoji: '🍠', group: 'vegetables', calories: 103, tip: 'Vitamin A and fibre for energy' },
  { id: 'tomato',   name: 'Tomato',       emoji: '🍅', group: 'vegetables', calories: 22,  tip: 'Lycopene antioxidant for heart health' },
  // Fats
  { id: 'avocado',  name: 'Avocado',      emoji: '🥑', group: 'fats',       calories: 160, tip: 'Healthy monounsaturated fats' },
  { id: 'olive_oil',name: 'Olive Oil',    emoji: '🫒', group: 'fats',       calories: 119, tip: 'Heart-healthy Mediterranean fat' },
  { id: 'butter',   name: 'Butter',       emoji: '🧈', group: 'fats',       calories: 102, tip: 'Use sparingly — saturated fat' },
];

export const BALANCED_PLATE = {
  grains: { min: 1, max: 2, label: '25% Grains' },
  proteins: { min: 1, max: 2, label: '25% Proteins' },
  vegetables: { min: 2, max: 3, label: '30% Vegetables' },
  fruits: { min: 1, max: 2, label: '15% Fruits' },
  dairy: { min: 0, max: 1, label: 'Small dairy' },
  fats: { min: 0, max: 1, label: 'Small fats' },
};
