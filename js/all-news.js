
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const newsList = document.querySelector("#all-news-list");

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
   * Create one article preview.
   */
  const createNewsItem = (newsItem) => {
    const article = document.createElement("article");

    article.className = "news-list-item";

    article.innerHTML = `
      <div class="news-list-item__media">
        <img loading="lazy" alt="">
      </div>

      <div class="news-list-item__content">
        <p class="news-list-item__category"></p>

        <time class="news-list-item__date"></time>

        <h3 class="news-list-item__title"></h3>

        <p class="news-list-item__summary"></p>

        <a class="button button--text">
          Read Full Article →
        </a>
      </div>
    `;

    const image = article.querySelector("img");

    const fallbackImage =
    "../../assets/logos/sssc-logo.png";

    image.addEventListener("error", () => {
    image.src = fallbackImage;
    image.alt = "Stafford Springs Soccer Club logo";
    }, { once: true });

    image.alt = newsItem.image
    ? newsItem.imageAlt || ""
    : "Stafford Springs Soccer Club logo";

    image.src = newsItem.image || fallbackImage;

    article.querySelector(".news-list-item__category").textContent =
      newsItem.category || "Club News";

    const dateElement = article.querySelector(
      ".news-list-item__date"
    );

    dateElement.dateTime = newsItem.publishedAt;

    dateElement.textContent =
      formatDisplayDate(newsItem.publishedAt);

    article.querySelector(".news-list-item__title").textContent =
      newsItem.title;

    article.querySelector(".news-list-item__summary").textContent =
      newsItem.summary;

    const link = article.querySelector("a");

    link.href =
      `./article.html?slug=${encodeURIComponent(newsItem.slug)}`;

    return article;
  };

  /**
   * Fetch and display all published news articles.
   */
  try {
    newsList.textContent = "Loading club news...";

    const newsItems = await getSanityNews();

    newsList.replaceChildren();

    if (newsItems.length === 0) {
      newsList.textContent =
        "No news articles are available at this time.";

      return;
    }

    newsItems.forEach((newsItem) => {
      newsList.append(createNewsItem(newsItem));
    });

  } catch (error) {
    console.error("Failed to load club news:", error);

    newsList.textContent =
      "Club news is temporarily unavailable.";
  }
});
