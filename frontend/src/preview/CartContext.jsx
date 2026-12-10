import { createContext, useContext, useState } from "react";
import { startingCart } from "./data";

// Shares one pretend cart between the preview pages. It lives only in the browser tab
// and resets on refresh; nothing is sent to the backend.
const CartContext = createContext(null);

// Wraps the preview pages so they can all read and change the same cart.
export function CartProvider({ children }) {
  const [items, setItems] = useState(startingCart);
  const [lastOrder, setLastOrder] = useState(null);

  // Adds one of a dish, or bumps its quantity if it is already in the cart.
  function addItem(dish) {
    setItems((current) => {
      const found = current.find((item) => item.id === dish.id);
      if (found) {
        return current.map((item) => (item.id === dish.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...current, { id: dish.id, name: dish.name, desc: dish.desc ?? dish.line ?? "", price: dish.price, image: dish.image, qty: 1 }];
    });
  }

  // Changes a dish's quantity by +1 or -1; at 0 the dish leaves the cart.
  function changeQty(id, step) {
    setItems((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + step } : item))
        .filter((item) => item.qty > 0)
    );
  }

  // Removes a dish from the cart completely.
  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  // Remembers what was "ordered" for the confirmation page, then empties the cart.
  function placeOrder(order) {
    setLastOrder(order);
    setItems([]);
  }

  const count = items.reduce((total, item) => total + item.qty, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, lastOrder, addItem, changeQty, removeItem, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
}

// Lets any preview page use the cart: const { items, addItem } = useCart();
export function useCart() {
  return useContext(CartContext);
}
