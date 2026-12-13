import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MovieFilters } from "../types/movie";

const initialState: MovieFilters = {
  search: "",
  type: "",
  year: "",
  page: 1,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setType(state, action: PayloadAction<MovieFilters["type"]>) {
      state.type = action.payload;
      state.page = 1;
    },
    setYear(state, action: PayloadAction<string>) {
      state.year = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setType, setYear, setPage, resetFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;
