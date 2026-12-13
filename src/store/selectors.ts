import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export const selectFilters = (state: RootState) => state.filters;
export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectThemeMode = (state: RootState) => state.theme.mode;

export const selectFavoriteIds = createSelector(
  [selectFavorites],
  (favorites) => new Set(favorites.map((item) => item.imdbID)),
);

export const selectFavoritesCount = createSelector(
  [selectFavorites],
  (favorites) => favorites.length,
);

export const selectHasActiveFilters = createSelector(
  [selectFilters],
  ({ type, year }) => Boolean(type || year),
);

export const selectIsFavorite = (state: RootState, id: string | undefined) =>
  id ? selectFavoriteIds(state).has(id) : false;
