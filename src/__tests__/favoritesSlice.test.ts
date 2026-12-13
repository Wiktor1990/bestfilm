import { describe, expect, it } from "vitest";
import favoritesReducer, {
  initialFavoritesState,
  toggleFavorite,
} from "../store/favoritesSlice";
import type { BaseMovie } from "../types/movie";

const movie: BaseMovie = {
  imdbID: "tt0848228",
  Title: "The Avengers",
  Year: "2012",
  Type: "movie",
  Poster: "N/A",
};

describe("favoritesSlice", () => {
  it("добавляет фильм в избранное", () => {
    const state = favoritesReducer(initialFavoritesState, toggleFavorite(movie));
    expect(state.items).toEqual([movie]);
  });

  it("удаляет фильм при повторном нажатии", () => {
    const withMovie = favoritesReducer(
      initialFavoritesState,
      toggleFavorite(movie),
    );
    const state = favoritesReducer(withMovie, toggleFavorite(movie));
    expect(state.items).toEqual([]);
  });

  it("не мутирует предыдущее состояние (чистая функция)", () => {
    const prev = { items: [] as BaseMovie[] };
    const next = favoritesReducer(prev, toggleFavorite(movie));
    expect(prev.items).toHaveLength(0);
    expect(next).not.toBe(prev);
  });
});
