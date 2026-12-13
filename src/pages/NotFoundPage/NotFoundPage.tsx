import { Link } from "react-router";
import { Box, Button, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { PATHS } from "../../router/paths";

export const NotFoundPage = () => {
  return (
    <Box
      sx={{
        py: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 2,
      }}
    >
      <Typography
        variant="h1"
        sx={{ fontWeight: 800, color: "primary.main", fontSize: { xs: 96, md: 140 } }}
      >
        404
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        Страница не найдена
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 420 }}>
        Возможно, ссылка устарела или в адресе опечатка.
      </Typography>
      <Button
        component={Link}
        to={PATHS.HOME}
        variant="contained"
        size="large"
        startIcon={<HomeIcon />}
        sx={{ mt: 2, borderRadius: 2.5 }}
      >
        На главную
      </Button>
    </Box>
  );
};
