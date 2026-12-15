
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const newsList = document.querySelector("#news-panel-list");

  if (!newsList) {
    return;
  }

  /**
   * Format the publication date.
   */
  const formatNewsDate = (dateString) => {
    const date = new Date(`${dateString}T12:00:00`);

    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  /**
   * Create one news card from a Sanity document.
   */
  const createNewsCard = (newsItem) => {
    const article = document.createElement("article");
    article.className = "card news-card";

    article.innerHTML = `
      <div class="card__content">
        <p class="card__eyebrow"></p>

        <time class="news-card__date"></time>

        <h3 class="card__title"></h3>

        <p class="card__description"></p>

        <div class="card__footer">
          <a class="button button--text">
            Read More →
          </a>
        </div>
      </div>
    `;

    article.querySelector(".card__eyebrow").textContent =
      newsItem.category || "Club News";

    const dateElement = article.querySelector(".news-card__date");

    dateElement.dateTime = newsItem.publishedAt;
    dateElement.textContent = formatDisplayDate(newsItem.publishedAt);

    article.querySelector(".card__title").textContent =
      newsItem.title;

    article.querySelector(".card__description").textContent =
      newsItem.summary;

    const link = article.querySelector(".card__footer a");

    link.href =
      `./pages/news/article.html?slug=${encodeURIComponent(newsItem.slug)}`;

    return article;
  };

  /**
   * Fetch and display the three latest news articles.
   */
  try {
    newsList.textContent = "Loading latest news...";

    const newsItems = await getSanityNews(3);

    newsList.replaceChildren();

    if (newsItems.length === 0) {
      newsList.textContent = "No news articles at this time.";
      return;
    }

    newsItems.forEach((newsItem) => {
      newsList.append(createNewsCard(newsItem));
    });

  } catch (error) {
    console.error("Failed to load Sanity news:", error);

    newsList.textContent =
      "Latest news is temporarily unavailable.";
  }
});
