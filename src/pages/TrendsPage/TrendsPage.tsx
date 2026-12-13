import { useState } from "react";
import { Alert, Box, Button, Chip, Typography } from "@mui/material";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import { useSearchMoviesQuery } from "../../api/omdbApi";
import { MovieList } from "../../components/MovieList/MovieList";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { toggleFavorite } from "../../store/favoritesSlice";
import { selectFavoriteIds } from "../../store/selectors";
import { getErrorMessage } from "../../helpers/errorHelper";

const TREND_TOPICS = ["Avengers", "Batman", "Dune", "Spider-Man", "Matrix"];

export const TrendsPage = () => {
  const dispatch = useAppDispatch();
  const [selectedTopic, setSelectedTopic] = useState(TREND_TOPICS[0]);
  const favoriteIds = useAppSelector(selectFavoriteIds);

  const { data, isLoading, isFetching, error, refetch } = useSearchMoviesQuery({
    search: selectedTopic,
    type: "movie",
    year: "",
    page: 1,
  });

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <WhatshotIcon sx={{ color: "primary.main", fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Trends Now
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 4 }}>
        {TREND_TOPICS.map((topic) => (
          <Chip
            key={topic}
            label={topic}
            clickable
            color={selectedTopic === topic ? "primary" : "default"}
            onClick={() => setSelectedTopic(topic)}
            sx={{ fontWeight: 600, px: 1 }}
          />
        ))}
      </Box>
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              Повторить
            </Button>
          }
        >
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
    </Box>
  );
};
