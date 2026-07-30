"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const fieldStatusList = document.querySelector(
    "#field-status-list"
  );

  if (
    !fieldStatusList ||
    typeof fields === "undefined" ||
    fields.length === 0
  ) {
    return;
  }

  /**
   * Convert the stored status value into a
   * user-friendly display label.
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

    const statusLabel = getStatusLabel(field.status);

    article.innerHTML = `
      <div class="field-status-item__content">
        <h3 class="field-status-item__name">
          ${field.name}
        </h3>

        <p class="field-status-item__message">
          ${field.message}
        </p>
      </div>

      <span
        class="
          field-status-item__badge
          field-status-item__badge--${field.status}
        "
      >
        ${statusLabel}
      </span>
    `;

    return article;
  };

  fields.forEach((field) => {
    fieldStatusList.append(
      createFieldStatusItem(field)
    );
  });
});