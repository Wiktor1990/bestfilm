import React from "react";
import { Link, generatePath } from "react-router";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  IconButton,
  Typography,
  Chip,
} from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import type { BaseMovie } from "../../types/movie";
import { getPosterUrl, handlePosterError } from "../../helpers/posterHelper";
import { PATHS } from "../../router/paths";

interface MovieCardProps {
  movie: BaseMovie;
  isFavorite: boolean;
  onToggleFavorite: (movie: BaseMovie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isFavorite,
  onToggleFavorite,
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(movie);
  };

  return (
    <Card
      sx={{
        bgcolor: "transparent",
        boxShadow: "none",
        position: "relative",
        transition: "transform 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
        },
      }}
    >
      <IconButton
        onClick={handleFavoriteClick}
        aria-label="Toggle favorite"
        sx={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 2,
          bgcolor: "rgba(36, 36, 38, 0.85)",
          color: isFavorite ? "primary.main" : "text.primary",
          "&:hover": {
            bgcolor: "rgba(36, 36, 38, 1)",
          },
        }}
      >
        {isFavorite ? <BookmarkIcon /> : <BookmarkBorderIcon />}
      </IconButton>
      <CardActionArea
        component={Link}
        to={generatePath(PATHS.MOVIE_DETAILS, { id: movie.imdbID })}
        sx={{ borderRadius: 3 }}
      >
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            image={getPosterUrl(movie.Poster)}
            alt={movie.Title}
            onError={handlePosterError}
            sx={{
              aspectRatio: "2 / 3",
              borderRadius: 3,
              objectFit: "cover",
              bgcolor: "background.paper",
            }}
          />
          <Chip
            label={movie.Type.toUpperCase()}
            size="small"
            sx={{
              position: "absolute",
              bottom: 12,
              left: 12,
              bgcolor: "rgba(0, 0, 0, 0.75)",
              color: "text.primary",
              fontWeight: 600,
              fontSize: "0.7rem",
            }}
          />
        </Box>
        <CardContent sx={{ px: 0, pt: 1.5, pb: 0 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              lineHeight: 1.3,
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {movie.Title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {movie.Year}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
