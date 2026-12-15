
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const articleContent = document.querySelector(
    "#news-article-content"
  );

  const status = document.querySelector(
    "#news-article-status"
  );

  if (!articleContent || !status) return;

  /**
   * Retrieve the article slug from the browser URL.
   */
  const params = new URLSearchParams(
    window.location.search
  );

  const slug = params.get("slug");

  if (!slug) {
    status.textContent = "No news article was selected.";
    return;
  }

  /**
   * Format the publication date.
   */
  const formatArticleDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(`${dateString}T12:00:00`);

    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  };

  /**
   * Fetch and display the selected article.
   */
  try {
    status.textContent = "Loading news article...";

    const article = await getSanityArticle(slug);

    if (!article) {
      status.textContent = "News article not found.";
      return;
    }

    document.title =
      `${article.title} | Stafford Springs Soccer Club`;

    document.querySelector("#article-category").textContent =
      article.category || "Club News";

    document.querySelector("#article-title").textContent =
      article.title;

    const dateElement = document.querySelector(
      "#article-date"
    );

    dateElement.dateTime = article.publishedAt;

    dateElement.textContent =
      formatDisplayDate(article.publishedAt);

    /**
     * Display the article image if available.
     */
    if (article.image) {
    const image = document.querySelector("#article-image");

    const media = document.querySelector("#article-media");

    image.addEventListener("error", () => {
        media.hidden = true;
    }, { once: true });

    image.alt = article.imageAlt || "";

    media.hidden = false;

    image.src = article.image;
    }

    /**
     * Render the full Portable Text article.
     */
    renderPortableText(
      article.body,
      document.querySelector("#article-body")
    );

    status.textContent = "";
    status.hidden = true;

    articleContent.hidden = false;

  } catch (error) {
    console.error("Failed to load news article:", error);

    status.textContent =
      "This news article is temporarily unavailable.";
  }
});
