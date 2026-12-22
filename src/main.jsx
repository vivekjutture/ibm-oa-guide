import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/funnel-display";
import "@fontsource-variable/onest";
import "./styles/index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./theme/theme.jsx";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={basename}>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </BrowserRouter>,
);
