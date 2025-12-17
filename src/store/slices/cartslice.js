import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "cart",
  initialState: { items: [], totalCents: 0 },
  reducers: {
    addItem: (state, action) => {
      const it = action.payload;
      const found = state.items.find(i => i.id === it.id);
      if (found) found.qty += 1; else state.items.push({ ...it, qty: 1 });
      state.totalCents += it.price_cents;
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const idx = state.items.findIndex(i => i.id === id);
      if (idx > -1) {
        const it = state.items[idx];
        state.totalCents -= it.price_cents * it.qty;
        state.items.splice(idx, 1);
      }
    },
    clearCart: (state) => { state.items = []; state.totalCents = 0; },
  },
});

export const { addItem, removeItem, clearCart } = slice.actions;
export default slice.reducer;
