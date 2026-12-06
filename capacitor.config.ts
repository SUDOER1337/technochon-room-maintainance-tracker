import type { CapacitorConfig } from "@capacitor/cli";

// Capacitor wraps the existing Vite build in dist/; it does not replace the
// web app or its local-storage data layer.
const config: CapacitorConfig = {
  appId: "com.ctccleantracker.app",
  appName: "CTC Clean Tracker",
  webDir: "dist",
  backgroundColor: "#f5f8fc",
  server: {
    // Keep local storage on a secure, stable origin inside the Android WebView.
    androidScheme: "https",
  },
};

export default config;
