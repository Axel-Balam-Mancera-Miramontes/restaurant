import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { CartItem, Dish } from '../types';
import { loadJSON, saveJSON } from '../utils/LocalStore';

type Action =
  | { type: 'ADD'; dish: Dish }
  | { type: 'INCREMENT'; dishId: string }
  | { type: 'DECREMENT'; dishId: string }
  | { type: 'CLEAR' };

interface State {
  items: CartItem[];
}

const initialState: State = { items: [] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD': {
      const items = [...state.items];
      const idx = items.findIndex((it) => it.dish.id === action.dish.id);
      if (idx >= 0) {
        const old = items[idx];
        items[idx] = { ...old, quantity: old.quantity + 1 };
      } else {
        items.push({ dish: action.dish, quantity: 1 });
      }
      return { items };
    }
    case 'INCREMENT': {
      const items = state.items.map((it) =>
        it.dish.id === action.dishId ? { ...it, quantity: it.quantity + 1 } : it
      );
      return { items };
    }
    case 'DECREMENT': {
      const items = state.items
        .map((it) => (it.dish.id === action.dishId ? { ...it, quantity: it.quantity - 1 } : it))
        .filter((it) => it.quantity > 0);
      return { items };
    }
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

const STORAGE_KEY = 'cart_items';

function save(items: CartItem[]) {
  saveJSON(STORAGE_KEY, items);
}

function load(): CartItem[] {
  const items = loadJSON<CartItem[]>(STORAGE_KEY, []);
  return Array.isArray(items)
    ? items
        .filter((x) => x && x.dish && typeof x.quantity === 'number')
        .map((x) => ({ dish: x.dish, quantity: Math.max(1, Math.floor(x.quantity)) }))
    : [];
}

interface CartContextValue {
  items: CartItem[];
  add: (dish: Dish) => void;
  increment: (dishId: string) => void;
  decrement: (dishId: string) => void;
  clear: () => void;
  totalMx: () => number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({ items: load() }));

  useEffect(() => {
    save(state.items);
  }, [state.items]);

  const value = useMemo<CartContextValue>(() => ({
    items: state.items,
    add: (dish: Dish) => dispatch({ type: 'ADD', dish }),
    increment: (dishId: string) => dispatch({ type: 'INCREMENT', dishId }),
    decrement: (dishId: string) => dispatch({ type: 'DECREMENT', dishId }),
    clear: () => dispatch({ type: 'CLEAR' }),
    totalMx: () => state.items.reduce((acc: number, it: CartItem) => acc + it.dish.priceMx * it.quantity, 0),
  }), [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
