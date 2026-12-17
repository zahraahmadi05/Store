import { createContext, useContext, useState } from "react";

export const ShoppingCartContext = createContext({});

export const useShoppingCartContext = () => {
  return useContext(ShoppingCartContext);
};

export function ShoppingCartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const handleIncreaseProductQty = (id) => {
    setCartItems((currentItems) => {
      let selectedItem = currentItems.find((item) => item.id === id);

      if (selectedItem == null) {
        return [...currentItems, { id: id, qty: 1 }];
      } else {
        return currentItems.map((item) => {
          if (item.id == id) {
            return { ...item, qty: item.qty + 1 };
          } else {
            return item;
          }
        });
      }
    });
  };

  const handleDecreaseProductQty = (id) => {
    setCartItems((currentItems) => {
      let selectedItem = currentItems.find((item) => item.id === id);

      if (selectedItem?.qty === 1) {
        return currentItems.filter((item) => item.id !== id);
      } else {
        return currentItems.map((item) => {
          if (item.id == id) {
            return { ...item, qty: item.qty - 1 };
          } else {
            return item;
          }
        });
      }
    });
  };

  const getProductQty = (id) => {
    return cartItems.find((item) => item.id == id)?.qty || 0;
  };

  return (
    <ShoppingCartContext.Provider
      value={{
        cartItems,
        handleIncreaseProductQty,
        handleDecreaseProductQty,
        getProductQty,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}
