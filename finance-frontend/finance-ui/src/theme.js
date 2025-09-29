import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0B74FF" },
    secondary: { main: "#FF8C42" },
    background: {
      default: "#F6F8FB",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
  },
  components: {
    MuiAppBar: { defaultProps: { elevation: 1 } },
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
  },
});

export default theme;
