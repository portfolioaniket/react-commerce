import { createContext } from "react";
import useLocalStorage from "../hooks/usseLocalStorage";

const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
  const [cartItems, setCartItems] = useLocalStorage("carts", {});
  const addToCart = (id) => {
    setCartItems((prev) => {
      return { ...prev, [id]: (prev[id] || 0) + 1 };
    });
  };
  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[id] > 1) {
        updated[id] -= 1;
      } else {
        delete updated[id];
      }
      return updated;
    });
  };

  const totalItems = Object.values(cartItems).reduce(
    (sum, qty) => sum + qty,
    0,
  );

  return (
    <ItemContext.Provider
      value={{ cartItems, addToCart, removeFromCart, totalItems }}
    >
      {children}
    </ItemContext.Provider>
  );
};
export default ItemContext;
