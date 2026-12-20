import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/LocalStorage";
import { login } from "../services/api";

export const ShoppingCartContext = createContext({});

export const useShoppingCartContext = () => {
  return useContext(ShoppingCartContext);
};

export function ShoppingCartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage("cartItems", []);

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

  const handleRemoveProduct = (id) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id != id),
    );
  };

  const cartQty = cartItems.reduce((totalQty, item) => totalQty + item.qty, 0);

  const [isLogin, setIsLogin] = useLocalStorage("isLogin", false);

  const handleLogin = () => {
    login("zara", "1234").finally(() => {
      setIsLogin(true);
    });
  };

  const handleLogOut = () => {
    setIsLogin(false);
  };

  return (
    <ShoppingCartContext.Provider
      value={{
        cartItems,
        handleIncreaseProductQty,
        handleDecreaseProductQty,
        getProductQty,
        handleRemoveProduct,
        cartQty,
        isLogin,
        handleLogin,
        handleLogOut,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}
