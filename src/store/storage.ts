import type { BaseMovie } from "../types/movie";
import type { ThemeMode } from "./themeSlice";

const FAVORITES_KEY = "bestfilm_favorites";
const THEME_KEY = "bestfilm_theme";

export const loadFavorites = (): BaseMovie[] => {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = data ? JSON.parse(data) : [];
    return Array.isArray(parsed) ? (parsed as BaseMovie[]) : [];
  } catch {
    return [];
  }
};

export const saveFavorites = (items: BaseMovie[]): void => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("Не удалось сохранить данные в localStorage", error);
  }
};

export const loadTheme = (): ThemeMode => {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
};

export const saveTheme = (mode: ThemeMode): void => {
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch (error) {
    console.warn("Не удалось сохранить данные в localStorage", error);
  }
};
