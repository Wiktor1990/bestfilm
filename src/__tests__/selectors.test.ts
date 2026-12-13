import { describe, expect, it } from "vitest";
import { setupStore } from "../store/store";
import { toggleFavorite } from "../store/favoritesSlice";
import { setType } from "../store/filtersSlice";
import {
  selectFavoriteIds,
  selectHasActiveFilters,
  selectIsFavorite,
} from "../store/selectors";
import type { BaseMovie } from "../types/movie";

const movie: BaseMovie = {
  imdbID: "tt0372784",
  Title: "Batman Begins",
  Year: "2005",
  Type: "movie",
  Poster: "N/A",
};

describe("selectors", () => {
  it("selectFavoriteIds и selectIsFavorite видят добавленный фильм", () => {
    const store = setupStore();
    store.dispatch(toggleFavorite(movie));
    const state = store.getState();

    expect(selectFavoriteIds(state).has(movie.imdbID)).toBe(true);
    expect(selectIsFavorite(state, movie.imdbID)).toBe(true);
    expect(selectIsFavorite(state, "unknown")).toBe(false);
  });

  it("selectFavoriteIds мемоизирован: тот же объект, пока избранное не менялось", () => {
    const store = setupStore();
    const first = selectFavoriteIds(store.getState());
    store.dispatch(setType("series"));
    expect(selectFavoriteIds(store.getState())).toBe(first);
  });

  it("selectHasActiveFilters реагирует на фильтры", () => {
    const store = setupStore();
    expect(selectHasActiveFilters(store.getState())).toBe(false);
    store.dispatch(setType("series"));
    expect(selectHasActiveFilters(store.getState())).toBe(true);
  });
});
