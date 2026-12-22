import { createRoot } from "react-dom/client";
// Fonts are served from this site, so no visitor data goes to Google
import "@fontsource-variable/inter";
import "@fontsource-variable/outfit";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
