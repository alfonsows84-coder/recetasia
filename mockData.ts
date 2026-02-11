
import { Recipe, PantryItem, Supermarket } from './types';

export const CATEGORIES = ['Todo', 'Italiana', 'Asiática', 'Saludable', 'Postres', 'Carnes'];
export const APPLIANCES = ['Airfryer', 'Horno', 'Thermomix', 'Sartén', 'Olla'];
export const MEAL_TIMES = ['Desayuno', 'Comida', 'Cena'];

export const FEATURED_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'Pasta Primavera',
    description: 'Sencilla, fresca y lista en 15 minutos con verduras de temporada.',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80',
    time: '15 min',
    difficulty: 'Fácil',
    category: 'Italiana',
    tags: ['Fácil', 'Italiana'],
    appliances: ['Sartén', 'Olla'],
    mealTime: 'Comida',
    ingredients: [
      { name: 'Espaguetis', amount: '200g', used: true },
      { name: 'Tomatitos Cherry', amount: '100g', used: true },
      { name: 'Albahaca fresca', amount: '1 manojo', used: true }
    ],
    steps: ['Hervir pasta', 'Saltear verduras', 'Mezclar y servir'],
    nutritionalInfo: { kcal: 450, protein: '12g', carbs: '65g', fats: '15g' }
  },
  {
    id: '2',
    name: 'Sushi Maki Mix',
    description: 'Domina el arte del maki en casa con salmón y aguacate.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    time: '45 min',
    difficulty: 'Difícil',
    category: 'Asiática',
    tags: ['Experto', 'Asiática'],
    appliances: ['Olla'],
    mealTime: 'Cena',
    ingredients: [],
    steps: []
  },
  {
    id: '3',
    name: 'Quinoa Bowl Veggie',
    description: 'Equilibrado y nutritivo para tu cena saludable.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    time: '25 min',
    difficulty: 'Fácil',
    category: 'Saludable',
    tags: ['Fácil', 'Saludable'],
    appliances: ['Olla'],
    mealTime: 'Comida',
    ingredients: [],
    steps: []
  },
  {
    id: '4',
    name: 'Salmón al Horno',
    description: 'Salmón jugoso con costra de hierbas y limón.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    time: '20 min',
    difficulty: 'Medio',
    category: 'Saludable',
    tags: ['Saludable', 'Omega-3'],
    appliances: ['Horno'],
    mealTime: 'Cena',
    ingredients: [],
    steps: []
  },
  {
    id: '5',
    name: 'Pollo Airfryer Crujiente',
    description: 'Alitas de pollo súper crujientes sin apenas aceite.',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    time: '18 min',
    difficulty: 'Fácil',
    category: 'Carnes',
    tags: ['Rápido', 'Sin Aceite'],
    appliances: ['Airfryer'],
    mealTime: 'Cena',
    ingredients: [],
    steps: []
  }
];

export const PANTRY_ITEMS: PantryItem[] = [
  {
    id: 'p1',
    name: 'Ternera Picada',
    category: 'Carnes',
    quantity: '1.2 kg',
    buyDate: '2023-10-21',
    expiryDate: '2023-10-24',
    status: 'critical',
    icon: '🥩'
  },
  {
    id: 'p2',
    name: 'Leche Entera',
    category: 'Lácteos',
    quantity: '2 Unid.',
    buyDate: '2023-10-22',
    expiryDate: '2023-10-26',
    status: 'warning',
    icon: '🥛'
  },
  {
    id: 'p3',
    name: 'Manzanas Fuji',
    category: 'Frutas',
    quantity: '6 Unid.',
    buyDate: '2023-10-23',
    expiryDate: '2023-11-01',
    status: 'fresh',
    icon: '🍎'
  },
  {
    id: 'p4',
    name: 'Aguacates',
    category: 'Frutas',
    quantity: '3 Unid.',
    buyDate: '2023-10-24',
    expiryDate: '2023-10-27',
    status: 'warning',
    icon: '🥑'
  }
];

export const SHOPPING_LIST: Supermarket[] = [
  {
    id: 'm1',
    name: 'Mercadona',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_Mercadona.svg/1024px-Logo_Mercadona.svg.png',
    subtotal: 12.30,
    isBestOption: true,
    items: [
      { id: 'i1', name: 'Leche Entera (Pack 6)', price: 5.70, originalPrice: 6.60, quantity: '1', completed: false },
      { id: 'i2', name: 'Huevos Camperos L (12u)', price: 2.45, quantity: '1', completed: true },
      { id: 'i3', name: 'Pechuga de Pollo 1kg', price: 4.15, quantity: '1', completed: false }
    ]
  },
  {
    id: 'c1',
    name: 'Carrefour',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Carrefour_logo.svg/1024px-Carrefour_logo.svg.png',
    subtotal: 30.20,
    items: [
      { id: 'i4', name: 'Detergente Líquido 5L', price: 14.50, discountNote: 'Ahorra 4,20€', quantity: '1', completed: false },
      { id: 'i5', name: 'Aceite de Oliva Virgen 1L', price: 9.20, quantity: '1', completed: false },
      { id: 'i6', name: 'Papel Higiénico 24u', price: 6.50, quantity: '1', completed: false }
    ]
  },
  {
    id: 'l1',
    name: 'Lidl',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Lidl-Logo.svg/1024px-Lidl-Logo.svg.png',
    subtotal: 8.45,
    items: [
      { id: 'i7', name: 'Pan de Molde Integral', price: 1.25, quantity: '2', completed: false },
      { id: 'i8', name: 'Queso Gouda en Lonchas', price: 2.35, quantity: '1', completed: false }
    ]
  }
];
