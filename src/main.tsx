import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./reset.css";
import "@radix-ui/themes/styles.css";
import AppContextProvider from "./contexts/app.context.tsx";

createRoot(document.getElementById("root")!).render(
  <AppContextProvider>
    <App />
  </AppContextProvider>
);
