import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import type { CartItem, Service } from '@/lib/types';

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  loading: boolean;
  addItem: (service: Service) => Promise<string | null>;
  updateQuantity: (itemId: string, quantity: number) => Promise<string | null>;
  removeItem: (itemId: string) => Promise<string | null>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async (userId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('cart_items')
      .select('id, service_id, quantity, services(*)')
      .eq('user_id', userId)
      .order('created_at');
    if (!error && data) setItems(data as CartItem[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      fetchCart(user.id);
    } else {
      setItems([]);
    }
  }, [user, fetchCart]);

  async function addItem(service: Service) {
    if (!user) return 'Please sign in to add items to your cart.';
    const existing = items.find((i) => i.service_id === service.id);
    if (existing) {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + 1 })
        .eq('id', existing.id)
        .eq('user_id', user.id);
      if (error) return error.message;
    } else {
      const { error } = await supabase
        .from('cart_items')
        .insert({ service_id: service.id });
      if (error) return error.message;
    }
    await fetchCart(user.id);
    return null;
  }

  async function updateQuantity(itemId: string, quantity: number) {
    if (!user) return 'Please sign in first.';
    if (quantity < 1) return removeItem(itemId);
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', itemId)
      .eq('user_id', user.id);
    if (error) return error.message;
    await fetchCart(user.id);
    return null;
  }

  async function removeItem(itemId: string) {
    if (!user) return 'Please sign in first.';
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId)
      .eq('user_id', user.id);
    if (error) return error.message;
    await fetchCart(user.id);
    return null;
  }

  async function clearCart() {
    if (!user) return;
    await supabase.from('cart_items').delete().eq('user_id', user.id);
    setItems([]);
  }

  const { count, subtotal } = useMemo(() => {
    let c = 0;
    let s = 0;
    for (const item of items) {
      const svc = Array.isArray(item.services) ? item.services[0] : item.services;
      if (!svc) continue;
      c += item.quantity;
      s += item.quantity * Number(svc.price);
    }
    return { count: c, subtotal: s };
  }, [items]);

  return (
    <CartContext.Provider
      value={{ items, count, subtotal, loading, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
