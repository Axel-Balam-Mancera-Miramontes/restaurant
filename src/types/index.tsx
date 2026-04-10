export type TabRoute = 'Menu' | 'Cart' | 'About';

export interface Dish {
  id: string;
  name: string;
  description: string;
  priceMx: number;
  image?: string;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export interface UserSession {
  name: string;
  email: string;
  provider: 'local';
}

export interface SignInResult {
  session: UserSession;
  isNewAccount: boolean;
}

export interface LoginFormValues {
  name: string;
  email: string;
  password: string;
}

export type NotificationCategory = 'auth' | 'order' | 'promo' | 'system';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  category: NotificationCategory;
}

export interface NotificationPreferences {
  orderUpdates: boolean;
  promos: boolean;
}
