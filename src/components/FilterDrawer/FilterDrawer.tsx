import React from "react";
import {
  Box,
  Button,
  Drawer,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { MovieFilters } from "../../types/movie";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  type: MovieFilters["type"];
  year: string;
  onTypeChange: (type: MovieFilters["type"]) => void;
  onYearChange: (year: string) => void;
  onReset: () => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  open,
  onClose,
  type,
  year,
  onTypeChange,
  onYearChange,
  onReset,
}) => {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 380 },
            bgcolor: "background.paper",
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          },
        },
      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Filters
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Type</InputLabel>
            <Select
              value={type}
              label="Type"
              onChange={(e) =>
                onTypeChange(e.target.value as MovieFilters["type"])
              }
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="movie">Movies</MenuItem>
              <MenuItem value="series">Series</MenuItem>
              <MenuItem value="episode">Episodes</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Release Year"
            placeholder="e.g. 2022"
            type="number"
            fullWidth
            value={year}
            onChange={(e) => onYearChange(e.target.value.slice(0, 4))}
          />
        </Box>
      </Box>
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="outlined"
          fullWidth
          size="large"
          onClick={onReset}
          sx={{ borderRadius: 2.5, py: 1.5 }}
        >
          Clear filter
        </Button>
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={onClose}
          sx={{ borderRadius: 2.5, py: 1.5 }}
        >
          Show results
        </Button>
      </Box>
    </Drawer>
  );
};
