// File: src/native.js
// Functions:
//   setupNativeNavigation() - Wire the Android hardware back button to web history
//
// This module is intentionally small and native-only. The web application keeps
// using normal browser navigation when it is not running inside Capacitor.

import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";

/** Connect Android's hardware back button to the app's hash-based view history.
 *  Falls back to closing the app when there is no earlier view to return to.
 *  @returns Promise that resolves after the listener is registered.
 */
async function setupNativeNavigation() {
  // Only register inside a Capacitor native shell; the browser keeps its default.
  if (!Capacitor.isNativePlatform()) return;

  await App.addListener("backButton", ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back();
      return;
    }

    App.exitApp();
  });
}

setupNativeNavigation().catch((error) => {
  // A broken back-button bridge should not prevent the web app from loading.
  console.error("Unable to register native back-button handling", error);
});
