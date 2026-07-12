import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#145DA0",
    },
    secondary: {
      main: "#10A37F",
    },
    background: {
      default: "#f4fbff",
      paper: "#ffffff",
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: "Arial, sans-serif",
  },
});

export default theme;