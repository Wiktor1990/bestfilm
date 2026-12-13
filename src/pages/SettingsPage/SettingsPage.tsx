import { Box, Paper, Switch, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { toggleTheme } from "../../store/themeSlice";
import { selectThemeMode } from "../../store/selectors";

export const SettingsPage = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);

  return (
    <Box sx={{ maxWidth: 600 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 800 }}>
        Settings
      </Typography>
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Color Mode
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {mode === "dark" ? "Dark theme enabled" : "Light theme enabled"}
          </Typography>
        </Box>
        <Switch
          checked={mode === "dark"}
          onChange={() => dispatch(toggleTheme())}
          color="primary"
        />
      </Paper>
    </Box>
  );
};
