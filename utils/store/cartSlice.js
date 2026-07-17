import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      console.log(state.items);
      const existingItem = state.items?.find((i) => i.id == item.id);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        const { id, title, thumbnail, price } = item;
        state.items?.push({
          id,
          title,
          thumbnail,
          price,
          qty: 1,
        });
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.items?.find((i) => i.id == id);
      if (existingItem && existingItem.qty > 1) {
        existingItem.qty -= 1;
      } else {
        state.items = state.items?.filter((i) => i.id != id);
      }
    },
    removeLine: (state, action) => {
      state.items = state.items.filter((item) => item.id != action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});
// console.log(cartSlice);
export const { addItem, removeItem, removeLine, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
