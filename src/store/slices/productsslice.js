import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const { data } = await api.get("/products/");
  return data;
});

const slice = createSlice({
  name: "products",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s)=>{s.status="loading";})
     .addCase(fetchProducts.fulfilled, (s,a)=>{s.list=a.payload; s.status="succeeded";})
     .addCase(fetchProducts.rejected, (s)=>{s.status="failed";});
  },
});

export default slice.reducer;
