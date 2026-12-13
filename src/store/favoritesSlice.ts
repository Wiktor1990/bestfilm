import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BaseMovie } from "../types/movie";

export interface FavoritesState {
  items: BaseMovie[];
}

export const initialFavoritesState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: initialFavoritesState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<BaseMovie>) {
      const exists = state.items.some(
        (m) => m.imdbID === action.payload.imdbID,
      );
      if (exists) {
        state.items = state.items.filter(
          (m) => m.imdbID !== action.payload.imdbID,
        );
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
