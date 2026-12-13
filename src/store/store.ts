import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { omdbApi } from "../api/omdbApi";
import filtersReducer from "./filtersSlice";
import favoritesReducer from "./favoritesSlice";
import themeReducer from "./themeSlice";
import { loadFavorites, loadTheme, saveFavorites, saveTheme } from "./storage";

const rootReducer = combineReducers({
  [omdbApi.reducerPath]: omdbApi.reducer,
  filters: filtersReducer,
  favorites: favoritesReducer,
  theme: themeReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const setupStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(omdbApi.middleware),
  });

export const store = setupStore({
  favorites: { items: loadFavorites() },
  theme: { mode: loadTheme() },
});

let prevFavorites = store.getState().favorites.items;
let prevTheme = store.getState().theme.mode;

store.subscribe(() => {
  const { favorites, theme } = store.getState();
  if (favorites.items !== prevFavorites) {
    prevFavorites = favorites.items;
    saveFavorites(favorites.items);
  }
  if (theme.mode !== prevTheme) {
    prevTheme = theme.mode;
    saveTheme(theme.mode);
  }
});

export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore["dispatch"];

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
