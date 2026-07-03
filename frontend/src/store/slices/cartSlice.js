import { createSlice } from "@reduxjs/toolkit";
import { logout } from "./authSlice";

const loadCart = () => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: loadCart(),
  },
  reducers: {
    addToCart(state, action) {
      const { product, quantity } = action.payload;
      const existingItem = state.cart.find(
        (item) => item.product.id === product.id,
      );
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.cart.push({ product, quantity });
      }
      saveCart(state.cart);
    },
    removeFromCart(state, action) {
      state.cart = state.cart.filter(
        (item) => item.product.id !== action.payload,
      );
      saveCart(state.cart);
    },
    updateQuantity(state, action) {
      const item = state.cart.find(
        (item) => item.product.id === action.payload.id,
      );
      if (item) {
        item.quantity = action.payload.quantity;
      }
      saveCart(state.cart);
    },
    clearCart(state) {
      state.cart = [];
      localStorage.removeItem("cart");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, (state) => {
      state.cart = [];
      localStorage.removeItem("cart");
    });
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
