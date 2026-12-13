import React from "react";
import { Box, Skeleton, Typography } from "@mui/material";
import type { BaseMovie } from "../../types/movie";
import { MovieCard } from "../MovieCard/MovieCard";

interface MovieListProps {
  movies: BaseMovie[];
  favoriteIds: Set<string>;
  onToggleFavorite: (movie: BaseMovie) => void;
  isLoading?: boolean;
}

export const MovieList: React.FC<MovieListProps> = ({
  movies,
  favoriteIds,
  onToggleFavorite,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
          gap: 3,
        }}
      >
        {Array.from({ length: 10 }).map((_, index) => (
          <Box key={index}>
            <Skeleton
              variant="rounded"
              sx={{ aspectRatio: "2 / 3", height: "auto", borderRadius: 3 }}
            />
            <Skeleton variant="text" sx={{ mt: 1.5, width: "80%" }} />
            <Skeleton variant="text" sx={{ width: "40%" }} />
          </Box>
        ))}
      </Box>
    );
  }

  if (!movies.length) {
    return (
      <Typography
        variant="h6"
        color="text.secondary"
        sx={{ py: 6, textAlign: "center" }}
      >
        Ничего не найдено. Попробуйте изменить запрос или фильтры.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
        gap: 3,
      }}
    >
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={favoriteIds.has(movie.imdbID)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </Box>
  );
};
