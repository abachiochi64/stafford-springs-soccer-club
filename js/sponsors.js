"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const sponsorsGrid = document.querySelector(
    "#sponsors-grid"
  );

  if (
    !sponsorsGrid ||
    typeof sponsors === "undefined" ||
    sponsors.length === 0
  ) {
    return;
  }

  /**
   * Create one sponsor card.
   */
  const createSponsorCard = (sponsor) => {
    const article = document.createElement("article");

    article.className = "card card--flat sponsor-card";

    article.innerHTML = `
      <a
        class="sponsor-card__link"
        href="${sponsor.website}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          class="sponsor-card__logo"
          src="${sponsor.logo}"
          alt="${sponsor.name}"
        >

        <span class="visually-hidden">
          Visit ${sponsor.name} website
        </span>
      </a>
    `;

    return article;
  };

  sponsors.forEach((sponsor) => {
    sponsorsGrid.append(
      createSponsorCard(sponsor)
    );
  });
});