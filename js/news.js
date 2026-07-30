"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const newsList = document.querySelector("#news-panel-list");

  if (
    !newsList ||
    typeof newsItems === "undefined" ||
    newsItems.length === 0
  ) {
    return;
  }

  /**
   * Create one news card from a news object.
   */
  const createNewsCard = (newsItem) => {
    const article = document.createElement("article");

    article.className = "card news-card";

    article.innerHTML = `
      <div class="card__content">
        <p class="card__eyebrow">
          ${newsItem.category}
        </p>

        <time
          class="news-card__date"
          datetime="${newsItem.dateTime}"
        >
          ${newsItem.date}
        </time>

        <h3 class="card__title">
          ${newsItem.title}
        </h3>

        <p class="card__description">
          ${newsItem.description}
        </p>

        <div class="card__footer">
          <a
            class="button button--text"
            href="${newsItem.link}"
          >
            Read More →
          </a>
        </div>
      </div>
    `;

    return article;
  };

  newsItems.forEach((newsItem) => {
    newsList.append(createNewsCard(newsItem));
  });
});