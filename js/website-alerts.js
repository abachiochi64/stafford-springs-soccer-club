
"use strict";

function initWebsiteAlerts() {
  const header = document.querySelector(".site-header");

  if (!header) return;

  const alertContainer = document.createElement("section");

  alertContainer.className = "website-alerts";
  alertContainer.setAttribute("aria-label", "Club announcements");
  alertContainer.setAttribute("aria-live", "polite");
  alertContainer.hidden = true;

  header.before(alertContainer);

  const alertPriority = {
    urgent: 0,
    warning: 1,
    info: 2
  };

  const alertLabels = {
    urgent: "Important Club Alert",
    warning: "Club Advisory",
    info: "Club Announcement"
  };

  let alerts = [];
  let previousRender = "";
  let isRefreshing = false;

  /**
   * Check whether an alert is currently active.
   */
  const isAlertActive = (alert) => {
    const now = Date.now();

    const startsAt = alert.startsAt
      ? new Date(alert.startsAt).getTime()
      : -Infinity;

    const endsAt = alert.endsAt
      ? new Date(alert.endsAt).getTime()
      : Infinity;

    return startsAt <= now && now < endsAt;
  };

  /**
   * Validate optional alert links.
   */
  const getSafeLink = (value) => {
    if (!value) return null;

    try {
      const url = new URL(value, window.location.origin);

      const isInternal =
        value.startsWith("/") &&
        url.origin === window.location.origin;

      const isExternal =
        value.startsWith("https://") &&
        url.protocol === "https:";

      return isInternal || isExternal ? url.href : null;

    } catch {
      return null;
    }
  };

  /**
   * Create an individual alert banner.
   */
  const createAlertBanner = (alert) => {
    const type = Object.hasOwn(alertPriority, alert.alertType)
      ? alert.alertType
      : "info";

    const banner = document.createElement("div");

    banner.className =
      `website-alert website-alert--${type}`;

    const inner = document.createElement("div");
    inner.className = "container website-alert__inner";

    const label = document.createElement("p");
    label.className = "website-alert__label";
    label.textContent = alertLabels[type];

    const message = document.createElement("p");
    message.className = "website-alert__message";
    message.textContent = alert.message;

    inner.append(label, message);

    const safeLink = getSafeLink(alert.linkUrl);

    if (alert.linkText && safeLink) {
      const link = document.createElement("a");

      link.className = "website-alert__link";
      link.textContent = `${alert.linkText} →`;
      link.href = safeLink;

      inner.append(link);
    }

    banner.append(inner);

    return banner;
  };

  /**
   * Display all currently active alerts.
   */
  const renderAlerts = () => {
    const activeAlerts = alerts
      .filter(isAlertActive)
      .sort((a, b) => {
        return (
          (alertPriority[a.alertType] ?? 2) -
          (alertPriority[b.alertType] ?? 2)
        );
      });

    const renderSignature = JSON.stringify(activeAlerts);

    if (renderSignature === previousRender) return;

    previousRender = renderSignature;

    alertContainer.replaceChildren();

    activeAlerts.forEach((alert) => {
      alertContainer.append(createAlertBanner(alert));
    });

    alertContainer.hidden = activeAlerts.length === 0;
  };


/**
 * Retrieve the latest alerts from Sanity.
 */
const refreshAlerts = async () => {
  // Avoid requests in hidden tabs or overlapping requests.
  if (document.hidden || isRefreshing) return;

  isRefreshing = true;

  try {
    alerts = await getSanityAlerts();

    renderAlerts();

  } catch (error) {
    console.error(
      "Failed to load website alerts:",
      error
    );

  } finally {
    isRefreshing = false;
  }
};

// Retrieve alerts when the page loads.
refreshAlerts();

// Check for updated alerts every 60 seconds.
setInterval(refreshAlerts, 60000);

// Check scheduling and expiration every 5 seconds.
setInterval(() => {
  if (!document.hidden) {
    renderAlerts();
  }
}, 5000);

// Refresh immediately when the visitor returns to the tab.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    renderAlerts();
    refreshAlerts();
  }
});

}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initWebsiteAlerts
  );
} else {
  initWebsiteAlerts();
}
