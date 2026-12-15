"use strict";

/**
 * Format a YYYY-MM-DD date for display.
 */
function formatDisplayDate(dateString, fallback = "") {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    return fallback;
  }

  const date = new Date(`${dateString}T12:00:00Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dateString
  ) {
    return fallback;
  }

  return date.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}