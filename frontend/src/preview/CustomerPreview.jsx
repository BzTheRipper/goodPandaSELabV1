import { useEffect } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { CartProvider } from "./CartContext";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmed from "./pages/OrderConfirmed";
import "./preview.css";

// Design preview of the customer flow, built from the Figma screens.
// Static pages with made-up data: no login and no backend calls.
// Lives under /preview so it does not touch the real app's routes.
export default function CustomerPreview() {
  const { pathname } = useLocation();

  // Start every page at the top, like a normal website (React keeps the old scroll position otherwise).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <CartProvider>
      <div className="gp">
        <Routes>
          <Route index element={<Home />} />
          <Route path="restaurants" element={<Restaurants />} />
          <Route path="restaurants/:id" element={<Restaurant />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-confirmed" element={<OrderConfirmed />} />
          <Route path="*" element={<Navigate to="/preview" replace />} />
        </Routes>
      </div>
    </CartProvider>
  );
}
