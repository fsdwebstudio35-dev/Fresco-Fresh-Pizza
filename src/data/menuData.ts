import { MenuItem, DealItem, PrayerTime, ReviewItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'p1',
    name: 'Chicken Tikka Pizza',
    category: 'pizza',
    description: 'Spicy marinated chicken tikka chunks, onions, green peppers, mushrooms, and 100% pure mozzarella cheese on our signature herb crust.',
    prices: { small: 850, medium: 1450, large: 2150 },
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true,
    tags: ['Best Seller', 'Spicy']
  },
  {
    id: 'p2',
    name: 'Chicken Fajita Pizza',
    category: 'pizza',
    description: 'Mexican style grilled fajita chicken, jalapeños, sun-dried tomatoes, capsicum, onions, and rich cheddar-mozzarella blend.',
    prices: { small: 890, medium: 1490, large: 2250 },
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true,
    tags: ['Chef Special']
  },
  {
    id: 'p3',
    name: 'Malai Boti Pizza',
    category: 'pizza',
    description: 'Creamy malai boti chicken chunks, white garlic sauce base, onions, mushrooms, and extra cheese. A desi favorite!',
    prices: { small: 920, medium: 1550, large: 2350 },
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Creamy', 'Must Try']
  },
  {
    id: 'p4',
    name: 'Smoky BBQ Pizza',
    category: 'pizza',
    description: 'Tender grilled chicken chunks tossed in smoky BBQ sauce, red onions, sweet corn, and stretchy mozzarella cheese.',
    prices: { small: 890, medium: 1490, large: 2250 },
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80',
    tags: ['Smoky BBQ']
  },
  {
    id: 'p5',
    name: 'Classic Pepperoni Pizza',
    category: 'pizza',
    description: 'Loaded with double layers of premium beef or chicken pepperoni slices and heaps of melted mozzarella on tomato herb sauce.',
    prices: { small: 950, medium: 1650, large: 2450 },
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Classic']
  },
  {
    id: 'p6',
    name: 'Ultimate Cheese Lover',
    category: 'pizza',
    description: 'A mountain of mozzarella, cheddar, parmesan, and gouda cheese melted to perfection on rich napoli tomato sauce.',
    prices: { small: 800, medium: 1390, large: 2050 },
    image: 'https://images.unsplash.com/photo-1548369937-0451cc77231f?auto=format&fit=crop&w=800&q=80',
    tags: ['Extra Cheese']
  },
  {
    id: 'b1',
    name: 'Fresco Supreme Crispy Burger',
    category: 'burger',
    description: 'Extra crispy golden fried chicken thigh fillet, spicy mayo sauce, crisp lettuce, and cheese slice in a toasted brioche bun.',
    prices: { regular: 550 },
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Juicy & Crispy']
  },
  {
    id: 'b2',
    name: 'Flame Grilled BBQ Burger',
    category: 'burger',
    description: 'Juicy beef/chicken patty glazed with smoky hickory BBQ sauce, caramelized onions, melted cheddar, and pickles.',
    prices: { regular: 620 },
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    tags: ['Smoky']
  },
  {
    id: 's1',
    name: 'Loaded Fries with Cheese & Jalapeños',
    category: 'sides',
    description: 'Golden crispy french fries drenched in hot melted cheese sauce, topped with jalapeño slices and special seasoning.',
    prices: { regular: 450 },
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Crispy Sides']
  },
  {
    id: 's2',
    name: 'Garlic Bread with Cheese (4 pcs)',
    category: 'sides',
    description: 'Freshly baked artisanal baguette infused with garlic butter, fresh parsley, and thick baked mozzarella cheese layer.',
    prices: { regular: 380 },
    image: 'https://images.unsplash.com/photo-1619531186177-44f4314400f3?auto=format&fit=crop&w=800&q=80',
    tags: ['Baked Fresh']
  },
  {
    id: 's3',
    name: 'Spicy Chicken Wings (6 pcs)',
    category: 'sides',
    description: 'Crispy fried chicken wings coated in tangy buffalo or fiery peri-peri sauce, served with garlic dip.',
    prices: { regular: 520 },
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Spicy']
  },
  {
    id: 'bev1',
    name: 'Fresco Special Mint Margarita',
    category: 'beverage',
    description: 'Refreshing crushed ice drink with fresh mint leaves, lemon juice, sprite, and secret syrup.',
    prices: { regular: 320 },
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    tags: ['Refreshing']
  },
  {
    id: 'bev2',
    name: 'Soft Drink (1.5 Litre)',
    category: 'beverage',
    description: 'Ice cold Pepsi, 7up, or Mirinda (Please mention choice in delivery instructions).',
    prices: { regular: 250 },
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    tags: ['Chilled']
  }
];

export const SPECIAL_DEALS: DealItem[] = [
  {
    id: 'deal1',
    name: 'Student Power Deal',
    category: 'deal',
    description: 'Perfect single meal for students looking for full satisfaction on a budget!',
    price: 699,
    originalPrice: 950,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    itemsIncluded: ['1 Personal Pizza (Small)', '1 Regular Fries', '1 Regular Drink'],
    isPopular: true
  },
  {
    id: 'deal2',
    name: 'Family Feast Deal',
    category: 'deal',
    description: 'The ultimate family gathering meal with plenty of variety and great savings.',
    price: 2499,
    originalPrice: 3200,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    itemsIncluded: ['2 Medium Pizzas (Tikka & Fajita)', '1 Large Garlic Bread', '4 Spicy Wings', '1.5 Litre Drink'],
    isPopular: true
  },
  {
    id: 'deal3',
    name: 'Party Extravaganza Deal',
    category: 'deal',
    description: 'Throwing a birthday or get-together? This feast covers all your guests!',
    price: 4599,
    originalPrice: 5800,
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80',
    itemsIncluded: ['3 Large Pizzas of Your Choice', '2 Portions of Loaded Fries', '2 Garlic Breads', '2 x 1.5 Litre Drinks'],
    isPopular: false
  }
];

export const PRAYER_TIMINGS: PrayerTime[] = [
  { name: 'Fajr', time: '05:15 AM', iqamah: '05:45 AM' },
  { name: 'Zuhr', time: '01:15 PM', iqamah: '01:45 PM', isCurrent: true },
  { name: 'Asar', time: '04:30 PM', iqamah: '05:00 PM' },
  { name: 'Maghrib', time: '05:38 PM', iqamah: '05:48 PM' },
  { name: 'Isha', time: '07:15 PM', iqamah: '07:45 PM' }
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Usman Malik',
    rating: 5,
    comment: 'The crust is so light and crispy, and the Malai Boti pizza is simply out of this world! Delivered hot and fresh.',
    date: '2 days ago',
    dish: 'Malai Boti Pizza'
  },
  {
    id: 'r2',
    author: 'Ayesha Khan',
    rating: 5,
    comment: 'Ordered the Family Feast for our weekend dinner. Excellent portion size, generous cheese, and prompt WhatsApp delivery!',
    date: '4 days ago',
    dish: 'Family Feast Deal'
  },
  {
    id: 'r3',
    author: 'Bilal Ahmed',
    rating: 5,
    comment: 'Best crispy burger in town! The bun was toasted perfectly and the chicken fillet was juicy and crunchy.',
    date: '1 week ago',
    dish: 'Fresco Supreme Burger'
  }
];
