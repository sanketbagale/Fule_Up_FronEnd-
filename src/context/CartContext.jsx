import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ meal, qty }]

  const add = (meal) =>
    setItems((prev) => {
      const found = prev.find((i) => i.meal.id === meal.id);
      if (found) {
        return prev.map((i) =>
          i.meal.id === meal.id ? { ...i, qty: Math.min(i.qty + 1, meal.availableQty) } : i
        );
      }
      return [...prev, { meal, qty: 1 }];
    });

  const setQty = (id, qty) =>
    setItems((prev) =>
      prev.map((i) =>
        i.meal.id === id ? { ...i, qty: Math.max(1, Math.min(qty, i.meal.availableQty)) } : i
      )
    );

  const remove = (id) => setItems((prev) => prev.filter((i) => i.meal.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.meal.price, 0);

  return (
    <CartContext.Provider value={{ items, add, setQty, remove, clear, count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
