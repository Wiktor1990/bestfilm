import React from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Badge,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import { PATHS } from "../../router/paths";
import { ErrorBoundary } from "../ErrorBoundary/ErrorBoundary";

const SIDEBAR_WIDTH = 240;

interface LayoutProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
  hasActiveFilters?: boolean;
}

const navItems = [
  { label: "Home", path: PATHS.HOME, icon: <HomeIcon /> },
  { label: "Trends", path: PATHS.TRENDS, icon: <WhatshotIcon /> },
  { label: "Favorites", path: PATHS.FAVORITES, icon: <BookmarkIcon /> },
  { label: "Settings", path: PATHS.SETTINGS, icon: <SettingsIcon /> },
];

export const Layout: React.FC<LayoutProps> = ({
  searchValue,
  onSearchChange,
  onOpenFilters,
  hasActiveFilters = false,
}) => {
  const location = useLocation();

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Drawer
        variant="permanent"
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: SIDEBAR_WIDTH,
            boxSizing: "border-box",
            bgcolor: "background.default",
            borderRight: "1px solid #242426",
            px: 2,
            py: 4,
          },
        }}
      >
        <Typography
          component={NavLink}
          to={PATHS.HOME}
          variant="h5"
          sx={{
            fontWeight: 800,
            textDecoration: "none",
            color: "text.primary",
            px: 2,
            mb: 5,
            letterSpacing: 0.5,
          }}
        >
          best
          <Box component="span" sx={{ color: "primary.main" }}>
            film
          </Box>
        </Typography>
        <List sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              sx={{
                borderRadius: 2.5,
                color: "text.secondary",
                "&.active": {
                  color: "primary.main",
                  bgcolor: "rgba(123, 97, 255, 0.12)",
                  "& .MuiListItemIcon-root": { color: "primary.main" },
                },
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                },
              }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{ primary: { sx: { fontWeight: 500 } } }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, maxWidth: 1400 }}>
        <Box component="header" sx={{ mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Search movies, series..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            sx={{
              bgcolor: "background.paper",
              borderRadius: 2.5,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "transparent",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#323236",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={onOpenFilters}
                      edge="end"
                      aria-label="Open filters"
                    >
                      <Badge
                        color="primary"
                        variant="dot"
                        invisible={!hasActiveFilters}
                      >
                        <TuneIcon sx={{ color: "text.secondary" }} />
                      </Badge>
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
        <Box component="main">
          <ErrorBoundary key={location.pathname}>
            <Outlet />
          </ErrorBoundary>
        </Box>
      </Box>
    </Box>
  );
};
