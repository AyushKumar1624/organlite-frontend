// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0f766e", // teal
      contrastText: "#ffffff"
    },
    secondary: {
      main: "#06b6d4", // cyan accent
    },
    success: {
      main: "#16a34a"
    },
    background: {
      default: "#f7fcfb",
      paper: "#ffffff"
    },
  },
  shape: {
    borderRadius: 12
  },
  components: {
    MuiAppBar: {
      defaultProps: {
        elevation: 4
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 10,
          boxShadow: "none",
        }
      }
    }
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 }
  }
});

export default theme;
