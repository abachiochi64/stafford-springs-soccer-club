
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const statusMessage = document.querySelector(
    "#newsletter-status"
  );

  const currentNewsletter = document.querySelector(
    "#newsletter-current"
  );

  const currentTitle = document.querySelector(
    "#newsletter-current-title"
  );

  const currentSubtitle = document.querySelector(
    "#newsletter-current-subtitle"
  );

  const currentBody = document.querySelector(
    "#newsletter-current-body"
  );

  const archiveSection = document.querySelector(
    "#newsletter-archive"
  );

  const archiveList = document.querySelector(
    "#newsletter-archive-list"
  );

  if (
    !statusMessage ||
    !currentNewsletter ||
    !currentTitle ||
    !currentSubtitle ||
    !currentBody ||
    !archiveSection ||
    !archiveList
  ) {
    return;
  }

  /**
   * Render the latest newsletter.
   */
  const renderCurrentNewsletter = (newsletter) => {
    currentTitle.textContent = newsletter.title;

    currentSubtitle.textContent =
      newsletter.subtitle || "";

    currentSubtitle.hidden = !newsletter.subtitle;

    renderPortableText(
      newsletter.body,
      currentBody
    );

    currentNewsletter.hidden = false;
  };

  /**
   * Create one archived newsletter accordion.
   */
  const createArchiveItem = (newsletter) => {
    const details = document.createElement("details");
    details.className = "faq-item";

    const summary = document.createElement("summary");
    summary.className = "faq-item__question";
    summary.textContent = newsletter.title;

    const content = document.createElement("div");

    content.className =
      "faq-item__answer newsletter-archive__content rich-text";

    if (newsletter.subtitle) {
      const subtitle = document.createElement("p");
      subtitle.textContent = newsletter.subtitle;

      content.append(subtitle);
    }

    const body = document.createElement("div");

    renderPortableText(
      newsletter.body,
      body
    );

    content.append(body);

    details.append(summary, content);

    return details;
  };

  /**
   * Render all previous newsletters.
   */
  const renderNewsletterArchive = (newsletters) => {
    archiveList.replaceChildren();

    newsletters.forEach((newsletter) => {
      archiveList.append(
        createArchiveItem(newsletter)
      );
    });

    archiveSection.hidden = newsletters.length === 0;
  };

  /**
   * Fetch and display newsletters from Sanity.
   */
  try {
    const newsletters = await getSanityNewsletters();

    if (newsletters.length === 0) {
      statusMessage.textContent =
        "No newsletters are currently available.";

      return;
    }

    const latestNewsletter = newsletters[0];

    const archivedNewsletters = newsletters.slice(1);

    renderCurrentNewsletter(latestNewsletter);

    renderNewsletterArchive(archivedNewsletters);

    statusMessage.hidden = true;

  } catch (error) {
    console.error("Failed to load newsletters:", error);

    currentNewsletter.hidden = true;
    archiveSection.hidden = true;

    statusMessage.hidden = false;

    statusMessage.textContent =
      "Newsletters are temporarily unavailable. Please check back later.";
  }
});
