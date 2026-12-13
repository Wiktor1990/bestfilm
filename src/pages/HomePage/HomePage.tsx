import { useEffect, useState } from "react";
import { Alert, Box, Pagination } from "@mui/material";
import { useSearchMoviesQuery } from "../../api/omdbApi";
import { MovieList } from "../../components/MovieList/MovieList";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { toggleFavorite } from "../../store/favoritesSlice";
import { setPage } from "../../store/filtersSlice";
import { selectFavoriteIds, selectFilters } from "../../store/selectors";
import { getErrorMessage } from "../../helpers/errorHelper";

export const HomePage = () => {
  const dispatch = useAppDispatch();
  const { search, type, year, page } = useAppSelector(selectFilters);
  const favoriteIds = useAppSelector(selectFavoriteIds);

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const { data, isLoading, isFetching, error } = useSearchMoviesQuery({
    search: debouncedSearch,
    type,
    year,
    page,
  });

  const totalPages = data?.totalResults
    ? Math.ceil(Number(data.totalResults) / 10)
    : 0;

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {getErrorMessage(error)}
        </Alert>
      )}

      {!error && data?.Response === "False" && !isFetching && (
        <Alert severity="info" sx={{ mb: 3 }}>
          {data.Error || "Фильмы не найдены"}
        </Alert>
      )}

      <MovieList
        movies={data?.Search || []}
        favoriteIds={favoriteIds}
        onToggleFavorite={(movie) => dispatch(toggleFavorite(movie))}
        isLoading={isLoading || isFetching}
      />
      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <Pagination
            count={Math.min(totalPages, 100)}
            page={page}
            onChange={(_, value) => {
              dispatch(setPage(value));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            color="primary"
            size="large"
          />
        </Box>
      )}
    </Box>
  );
};
