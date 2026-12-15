
"use strict";

// Locate the shared JavaScript directory.
const sharedScriptDirectory = new URL(
  ".",
  document.currentScript.src
);

/**
 * Load an external JavaScript file.
 */
function loadSharedScript(filename) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = new URL(
      filename,
      sharedScriptDirectory
    ).href;

    script.onload = resolve;
    script.onerror = reject;

    document.head.append(script);
  });
}

/**
 * Initialize the site-wide alert system.
 */
async function loadWebsiteAlerts() {
  try {
    if (typeof getSanityAlerts !== "function") {
      await loadSharedScript("sanity.js");
    }

    await loadSharedScript("website-alerts.js");

  } catch (error) {
    console.error(
      "Failed to initialize website alerts:",
      error
    );
  }
}

/**
 * Initialize shared website functionality.
 */
function initWebsite() {
  const currentYearElement =
    document.querySelector("#current-year");

  if (currentYearElement) {
    currentYearElement.textContent =
      new Date().getFullYear();
  }

  loadWebsiteAlerts();
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initWebsite
  );
} else {
  initWebsite();
}
