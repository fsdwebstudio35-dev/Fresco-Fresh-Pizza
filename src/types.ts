export type CategoryType = 'all' | 'pizza' | 'burger' | 'sides' | 'beverage' | 'deal';

export interface MenuItem {
  id: string;
  name: string;
  category: 'pizza' | 'burger' | 'sides' | 'beverage';
  description: string;
  prices: {
    small?: number;
    medium?: number;
    large?: number;
    regular?: number;
  };
  image: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  tags?: string[];
}

export interface DealItem {
  id: string;
  name: string;
  category: 'deal';
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  itemsIncluded: string[];
  isPopular?: boolean;
}

export type ProductItem = MenuItem | DealItem;

export interface CartItem {
  cartId: string; // unique instance id (item.id + size)
  productId: string;
  name: string;
  price: number;
  size?: 'small' | 'medium' | 'large' | 'regular';
  quantity: number;
  image: string;
  category: string;
}

export interface PrayerTime {
  name: string;
  time: string;
  iqamah: string;
  isCurrent?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  dish: string;
}
