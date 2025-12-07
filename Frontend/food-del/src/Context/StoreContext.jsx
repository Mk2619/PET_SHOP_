// src/Context/StoreContext.jsx
import { createContext, useEffect, useState } from "react";

import { accessories_list,  food_list, menu_list, pharmacy_list as pharmacyProducts } from "../assets/assets";




export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const [ordersData, setOrdersData] = useState({});
  const [token, setToken] = useState("");

  const url = "https://pet-and-co.onrender.com";
  const currency = "₹";
  const deliveryCharge = 50;

  // Clear entire cart
  const clearCart = () => setCartItems({});

  // Add item to cart
  const addToCart = (itemId, quantity = 1) => {
    // Find item in food_list or pharmacyProducts
    const product =
      food_list.find(f => f.food_id === itemId) ||
      pharmacyProducts.find(p => p.food_id === itemId);

    if (!product) return;

    setCartItems(prev => {
      const existingItem = prev[itemId] || { ...product, quantity: 0 };
      return {
        ...prev,
        [itemId]: { ...existingItem, quantity: existingItem.quantity + quantity }
      };
    });
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCartItems(prev => {
      const existingItem = prev[itemId];
      if (!existingItem) return prev;

      if (existingItem.quantity <= 1) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }

      return {
        ...prev,
        [itemId]: { ...existingItem, quantity: existingItem.quantity - 1 }
      };
    });
  };

  // Get total cart amount
  const getTotalCartAmount = () => {
    return Object.values(cartItems).reduce(
      (total, item) => total + item.food_price * item.quantity,
      0
    );
  };

  // Load token from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) setToken(savedToken);
  }, []);

  const contextValue = {
    accessories_list,
    food_list,
    pharmacy_list: pharmacyProducts,
    menu_list,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    ordersData,
    url,
    token,
    setToken,
    currency,
    deliveryCharge,
    clearCart
    
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
