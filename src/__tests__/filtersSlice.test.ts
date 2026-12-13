import { describe, expect, it } from "vitest";
import filtersReducer, {
  resetFilters,
  setPage,
  setSearch,
  setType,
  setYear,
} from "../store/filtersSlice";
import type { MovieFilters } from "../types/movie";

const initial: MovieFilters = { search: "", type: "", year: "", page: 1 };

describe("filtersSlice", () => {
  it("меняет поисковый запрос и сбрасывает страницу на первую", () => {
    const state = filtersReducer(
      { ...initial, page: 5 },
      setSearch("Batman"),
    );
    expect(state.search).toBe("Batman");
    expect(state.page).toBe(1);
  });

  it("меняет тип и год, сбрасывая страницу", () => {
    let state = filtersReducer({ ...initial, page: 3 }, setType("series"));
    expect(state).toMatchObject({ type: "series", page: 1 });
    state = filtersReducer({ ...state, page: 4 }, setYear("2020"));
    expect(state).toMatchObject({ year: "2020", page: 1 });
  });

  it("переключает страницу", () => {
    expect(filtersReducer(initial, setPage(7)).page).toBe(7);
  });

  it("сбрасывает все фильтры", () => {
    const changed: MovieFilters = {
      search: "Dune",
      type: "movie",
      year: "2021",
      page: 2,
    };
    expect(filtersReducer(changed, resetFilters())).toEqual(initial);
  });
});
