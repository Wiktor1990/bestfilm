// import { createTheme } from "@mui/material";
// import { useMemo } from "react";
// import { useAppSelector } from "../store/store";
// const mode = useAppSelector((state) => state.theme.mode);
// export const theme = useMemo(
//   () =>
//     createTheme({
//       palette: {
//         mode,
//         primary: {
//           main: "#7B61FF",
//         },
//         background:
//           mode === "dark"
//             ? { default: "#000000", paper: "#242426" }
//             : { default: "#F5F6FA", paper: "#FFFFFF" },
//         text:
//           mode === "dark"
//             ? { primary: "#FFFFFF", secondary: "#80858B" }
//             : { primary: "#1A1A1D", secondary: "#6E7175" },
//       },
//       typography: {
//         fontFamily: "'Inter', 'Roboto', sans-serif",
//       },
//     }),
//   [mode],
// );
