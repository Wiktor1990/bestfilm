import { Box, Typography } from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { MovieList } from "../../components/MovieList/MovieList";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { toggleFavorite } from "../../store/favoritesSlice";
import { selectFavoriteIds, selectFavorites } from "../../store/selectors";

export const FavoritesPage = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const favoriteIds = useAppSelector(selectFavoriteIds);

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4 }}>
        <BookmarkIcon sx={{ color: "primary.main", fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Favorites ({favorites.length})
        </Typography>
      </Box>
      {favorites.length === 0 ? (
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ py: 8, textAlign: "center" }}
        >
          Список избранного пока пуст. Нажмите на иконку закладки на любом
          фильме, чтобы сохранить его сюда.
        </Typography>
      ) : (
        <MovieList
          movies={favorites}
          favoriteIds={favoriteIds}
          onToggleFavorite={(movie) => dispatch(toggleFavorite(movie))}
        />
      )}
    </Box>
  );
};
