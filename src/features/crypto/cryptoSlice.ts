import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { Crypto, CryptoState } from "./cryptoTypes";

const API_URL = "https://api.coinranking.com/v2/coins?limit=10";


export const fetchCryptos = createAsyncThunk(
  "crypto/fetchCryptos",
  async () => {
    const res = await axios.get(API_URL);
    console.log(res);
    return res.data.data.coins as Crypto[];
  }
);

const initialState: CryptoState = {
  data: [],
  loading: false,
  error: null,
  search: "",
  sortBy: null,
};

const cryptoSlice = createSlice({
  name: "crypto",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setSortBy(state, action: PayloadAction<"name" | "price" | null>) {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCryptos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCryptos.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCryptos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch";
      });
  },
});

export const { setSearch, setSortBy } = cryptoSlice.actions;
export default cryptoSlice.reducer;
