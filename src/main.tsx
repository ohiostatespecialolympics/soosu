import { createRoot } from "react-dom/client";
import { Capacitor } from "@capacitor/core";
import App from "./App.tsx";
import ErrorBoundary from "./components/app/ErrorBoundary";
import { initCrashReporting } from "./lib/crashReporting";
import "./index.css";

initCrashReporting();

// Lets CSS follow the iPhone's text size setting (Dynamic Type) in the iOS app.
document.documentElement.classList.add(`platform-${Capacitor.getPlatform()}`);

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
