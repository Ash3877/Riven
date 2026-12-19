import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

// Uygulamanın giriş noktası: App bileşenini index.html'deki #root div'ine çizer.
// BrowserRouter, adres çubuğundaki yolu (/friends gibi) React'e bildirir.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
