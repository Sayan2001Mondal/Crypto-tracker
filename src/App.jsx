import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

import Home from "./pages/Home";
import CoinDetails from "./pages/CoinDetails";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light"
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Home darkMode={darkMode} setDarkMode={setDarkMode} />
            }
          />
<Route
  path="/coin/:id"
  element={
    <CoinDetails
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  }
/>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
