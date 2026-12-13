import { createSlice } from "@reduxjs/toolkit";

export type ThemeMode = "dark" | "light";

export interface ThemeState {
  mode: ThemeMode;
}

export const initialThemeState: ThemeState = {
  mode: "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState: initialThemeState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "dark" ? "light" : "dark";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
