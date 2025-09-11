import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./assets/scss/main.scss";
import { ModalProvider } from "./constants/ModalContext.jsx";

createRoot(document.getElementById("root")).render(
  <ModalProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ModalProvider>
);
