import { useParams, useNavigate } from "react-router";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import StarIcon from "@mui/icons-material/Star";
import { useGetMovieByIdQuery } from "../../api/omdbApi";
import { getPosterUrl, handlePosterError } from "../../helpers/posterHelper";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { toggleFavorite } from "../../store/favoritesSlice";
import { selectIsFavorite } from "../../store/selectors";

export const MoviePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    data: movie,
    isLoading,
    error,
  } = useGetMovieByIdQuery(id || "", {
    skip: !id,
  });

  const isFavorite = useAppSelector((state) =>
    selectIsFavorite(state, movie?.imdbID),
  );

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !movie || movie.Response === "False") {
    return (
      <Box>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mb: 3 }}
        >
          Back
        </Button>
        <Alert severity="error">
          Фильм не найден или произошла ошибка загрузки.
        </Alert>
      </Box>
    );
  }

  const detailsRows = [
    { label: "Year", value: movie.Year },
    { label: "Released", value: movie.Released },
    { label: "BoxOffice", value: movie.BoxOffice },
    { label: "Country", value: movie.Country },
    { label: "Director", value: movie.Director },
    { label: "Writer", value: movie.Writer },
    { label: "Actors", value: movie.Actors },
    { label: "Awards", value: movie.Awards },
  ].filter((row) => row.value && row.value !== "N/A");

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3, color: "text.secondary" }}
      >
        Back
      </Button>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 5,
        }}
      >
        <Box sx={{ width: { xs: "100%", sm: 280 }, flexShrink: 0 }}>
          <Box
            component="img"
            src={getPosterUrl(movie.Poster)}
            alt={movie.Title}
            onError={handlePosterError}
            sx={{
              width: "100%",
              aspectRatio: "2 / 3",
              objectFit: "cover",
              borderRadius: 3,
              bgcolor: "background.paper",
            }}
          />
          <Button
            variant={isFavorite ? "contained" : "outlined"}
            fullWidth
            size="large"
            startIcon={isFavorite ? <BookmarkIcon /> : <BookmarkBorderIcon />}
            onClick={() =>
              dispatch(
                toggleFavorite({
                  imdbID: movie.imdbID,
                  Title: movie.Title,
                  Year: movie.Year,
                  Type: movie.Type,
                  Poster: movie.Poster,
                }),
              )
            }
            sx={{ mt: 2, borderRadius: 2.5, py: 1.5 }}
          >
            {isFavorite ? "In Favorites" : "Add to Favorites"}
          </Button>
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {movie.Genre}
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            {movie.Title}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 4 }}>
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <Chip
                icon={<StarIcon sx={{ color: "#F5C518 !important" }} />}
                label={`IMDb ${movie.imdbRating}`}
                sx={{ bgcolor: "#242426", fontWeight: 700 }}
              />
            )}
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <Chip
                label={movie.Runtime}
                sx={{ bgcolor: "#242426", fontWeight: 600 }}
              />
            )}
            {movie.Rated && movie.Rated !== "N/A" && (
              <Chip
                label={movie.Rated}
                sx={{ bgcolor: "#242426", fontWeight: 600 }}
              />
            )}
          </Box>
          <Typography
            variant="body1"
            sx={{ lineHeight: 1.7, mb: 4, maxWidth: 800 }}
          >
            {movie.Plot}
          </Typography>
          <Divider sx={{ borderColor: "#242426", mb: 3 }} />
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {detailsRows.map((row) => (
              <Box key={row.label} sx={{ display: "flex", gap: 3 }}>
                <Typography
                  sx={{ width: 120, color: "text.secondary", flexShrink: 0 }}
                >
                  {row.label}
                </Typography>
                <Typography sx={{ fontWeight: 500 }}>{row.value}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
