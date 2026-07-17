import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

// 🔥 load from localStorage
const loadCartFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : { items: [] };
  } catch {
    return { items: [] };
  }
};

const preloadedState = {
  cart: loadCartFromLocalStorage(),
};

const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState,
});

// 🔥 subscribe here
appStore.subscribe(() => {
  try {
    const state = appStore.getState();
    localStorage.setItem("cart", JSON.stringify(state.cart));
  } catch (e) {
    console.error("Could not save cart", e);
  }
});

export default appStore;
