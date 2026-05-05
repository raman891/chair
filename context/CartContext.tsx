
"use client"
import { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
  size?: string;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string, variant?: string, size?: string) => void;
  updateQuantity: (id: string, quantity: number, variant?: string, size?: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const getKey = (id: string, variant?: string, size?: string) =>
  `${id}__${variant || ""}__${size || ""}`;

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const key = getKey(item.id, item.variant, item.size);
      const existing = prev.find(
        (i) => getKey(i.id, i.variant, i.size) === key
      );
      if (existing) {
        return prev.map((i) =>
          getKey(i.id, i.variant, i.size) === key
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { ...item, quantity }];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string, variant?: string, size?: string) => {
    const key = getKey(id, variant, size);
    setItems((prev) => prev.filter((i) => getKey(i.id, i.variant, i.size) !== key));
  };

  const updateQuantity = (id: string, quantity: number, variant?: string, size?: string) => {
    if (quantity <= 0) return removeItem(id, variant, size);
    const key = getKey(id, variant, size);
    setItems((prev) =>
      prev.map((i) =>
        getKey(i.id, i.variant, i.size) === key ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, isOpen, setIsOpen, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
