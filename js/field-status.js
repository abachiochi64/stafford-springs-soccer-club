
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const fieldStatusList = document.querySelector(
    "#field-status-list"
  );

  if (!fieldStatusList) return;

  /**
   * Convert a stored status into a display label.
   */
  const getStatusLabel = (status) => {
    if (status === "open") {
      return "Open";
    }

    if (status === "closed") {
      return "Closed";
    }

    if (status === "limited") {
      return "Limited";
    }

    return "Unknown";
  };

  /**
   * Create one field-status row.
   */
  const createFieldStatusItem = (field) => {
    const article = document.createElement("article");
    article.className = "field-status-item";

    const content = document.createElement("div");
    content.className = "field-status-item__content";

    const name = document.createElement("h3");
    name.className = "field-status-item__name";
    name.textContent = field.name;

    content.append(name);

    if (field.message) {
      const message = document.createElement("p");
      message.className = "field-status-item__message";
      message.textContent = field.message;

      content.append(message);
    }

    const badge = document.createElement("span");
    badge.className = "field-status-item__badge";

    const validStatuses = ["open", "closed", "limited"];

    if (validStatuses.includes(field.status)) {
      badge.classList.add(
        `field-status-item__badge--${field.status}`
      );
    } else {
      badge.classList.add(
        "field-status-item__badge--unknown"
      );
    }

    badge.textContent = getStatusLabel(field.status);

    article.append(content, badge);

    return article;
  };

  /**
   * Display a loading, empty, or error message.
   */
  const showMessage = (text) => {
    const message = document.createElement("p");

    message.className = "field-status-panel__message";
    message.textContent = text;

    fieldStatusList.replaceChildren(message);
  };

  /**
   * Fetch and render field statuses from Sanity.
   */
  try {
    showMessage("Loading field conditions...");

    const fields = await getSanityFieldStatuses();

    if (fields.length === 0) {
      showMessage(
        "No field status information is currently available."
      );

      return;
    }

    fieldStatusList.replaceChildren();

    fields.forEach((field) => {
      fieldStatusList.append(
        createFieldStatusItem(field)
      );
    });

  } catch (error) {
    console.error("Failed to load field statuses:", error);

    showMessage(
      "Field status information is temporarily unavailable. Please contact SSSC before attending scheduled activities."
    );
  }
});
