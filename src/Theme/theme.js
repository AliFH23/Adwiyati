import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#145DA0",
      dark: "#0B3C6F",
      light: "#EAF4FF",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#10A37F",
      dark: "#087F63",
      light: "#E8F8F3",
      contrastText: "#FFFFFF",
    },

    success: {
      main: "#10A37F",
      light: "#E8F8F3",
    },

    warning: {
      main: "#F59E0B",
      light: "#FFF4DF",
    },

    error: {
      main: "#E5484D",
      light: "#FDECEC",
    },

    background: {
      default: "#F6FAFD",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#102A43",
      secondary: "#627D98",
    },

    divider: "#E3EDF5",
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: "Arial, sans-serif",

    h4: {
      fontWeight: 700,
      color: "#102A43",
    },

    h5: {
      fontWeight: 700,
      color: "#102A43",
    },

    h6: {
      fontWeight: 700,
      color: "#102A43",
    },

    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid #E3EDF5",
          boxShadow: "0 6px 20px rgba(20, 93, 160, 0.06)",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          textTransform: "none",
        },

        contained: {
          boxShadow: "none",

          "&:hover": {
            boxShadow: "0 6px 16px rgba(20, 93, 160, 0.15)",
          },
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "#FFFFFF",
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 700,
          color: "#102A43",
          backgroundColor: "#F8FBFD",
        },

        root: {
          borderColor: "#E3EDF5",
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;