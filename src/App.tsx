import { useMemo, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { Layout } from "./components/Layout/Layout";
import { FilterDrawer } from "./components/FilterDrawer/FilterDrawer";
import { HomePage } from "./pages/HomePage/HomePage";
import { TrendsPage } from "./pages/TrendsPage/TrendsPage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";
import { SettingsPage } from "./pages/SettingsPage/SettingsPage";
import { MoviePage } from "./pages/MoviePage/MoviePage";
import { PATHS } from "./router/paths";
import { useAppDispatch, useAppSelector } from "./store/store";
import {
  setSearch,
  setType,
  setYear,
  resetFilters,
} from "./store/filtersSlice";
import {
  selectFilters,
  selectHasActiveFilters,
  selectThemeMode,
} from "./store/selectors";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";

export function App() {
  const dispatch = useAppDispatch();
  const { search, type, year } = useAppSelector(selectFilters);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);
  const mode = useAppSelector(selectThemeMode);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: "#7B61FF",
          },
          background:
            mode === "dark"
              ? { default: "#000000", paper: "#242426" }
              : { default: "#F5F6FA", paper: "#FFFFFF" },
          text:
            mode === "dark"
              ? { primary: "#FFFFFF", secondary: "#80858B" }
              : { primary: "#1A1A1D", secondary: "#6E7175" },
        },
        typography: {
          fontFamily: "'Inter', 'Roboto', sans-serif",
        },
      }),
    [mode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <Layout
                searchValue={search}
                onSearchChange={(val) => dispatch(setSearch(val))}
                onOpenFilters={() => setIsFilterOpen(true)}
                hasActiveFilters={hasActiveFilters}
              />
            }
          >
            <Route path={PATHS.HOME} element={<HomePage />} />
            <Route path={PATHS.TRENDS} element={<TrendsPage />} />
            <Route path={PATHS.FAVORITES} element={<FavoritesPage />} />
            <Route path={PATHS.SETTINGS} element={<SettingsPage />} />
            <Route path={PATHS.MOVIE_DETAILS} element={<MoviePage />} />
            <Route path={PATHS.NOT_FOUND} element={<NotFoundPage />} />
          </Route>
        </Routes>
        <FilterDrawer
          open={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          type={type}
          year={year}
          onTypeChange={(val) => dispatch(setType(val))}
          onYearChange={(val) => dispatch(setYear(val))}
          onReset={() => dispatch(resetFilters())}
        />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
