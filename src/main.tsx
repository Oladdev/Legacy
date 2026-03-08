import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const preloader = document.getElementById("preloader");
if (preloader) {
  preloader.classList.add("fade-out");
  setTimeout(() => preloader.remove(), 600);
}

createRoot(document.getElementById("root")!).render(<App />);
