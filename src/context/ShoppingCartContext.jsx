import { createContext, useContext, useState } from "react";

export const ShoppingCartContext = createContext({});

export const useShoppingCartContext = () => {
  return useContext(ShoppingCartContext);
};

export function ShoppingCartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  return (
    <ShoppingCartContext.Provider value={{ cartItems, setCartItems }}>
      {children}
    </ShoppingCartContext.Provider>
  );
}
