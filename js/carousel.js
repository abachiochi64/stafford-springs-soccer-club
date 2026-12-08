
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const track = document.querySelector("#event-carousel-track");

  const indicatorsContainer = document.querySelector(
    "#event-carousel-indicators"
  );

  const previousButton = document.querySelector(
    ".event-carousel__button--previous"
  );

  const nextButton = document.querySelector(
    ".event-carousel__button--next"
  );

  if (
    !track ||
    !indicatorsContainer ||
    !previousButton ||
    !nextButton
  ) {
    return;
  }

  let events = [];
  let currentSlide = 0;

  /**
   * Format Sanity's YYYY-MM-DD dates for display.
   */
  const formatEventDate = (dateString) => {
    if (!dateString) return "Date TBA";

    const date = new Date(`${dateString}T12:00:00`);

    if (Number.isNaN(date.getTime())) {
      return "Date TBA";
    }

    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  /**
   * Create one event slide from an event object.
   */
  const createEventSlide = (event, index) => {
    const article = document.createElement("article");

    article.className = "event-slide";

    article.setAttribute(
      "aria-label",
      `${index + 1} of ${events.length}`
    );

    const imageHTML = event.image
      ? `
        <div class="event-slide__media">
          <img src="${event.image}" alt="">
        </div>
      `
      : "";

    const linkHTML = event.link
      ? `
        <div>
          <a
            class="button button--secondary"
            href="${event.link}"
          >
            More Details
          </a>
        </div>
      `
      : "";

    article.innerHTML = `
      ${imageHTML}

      <div class="event-slide__content">
        <p class="event-slide__category">
          ${event.category || "Club Event"}
        </p>

        <h3 class="event-slide__title">
          ${event.title || "Untitled Event"}
        </h3>

        <div class="event-slide__meta">
          <span>
            <strong>Date:</strong>
            ${formatEventDate(event.date)}
          </span>

          <span>
            <strong>Time:</strong>
            ${event.time || "Time TBA"}
          </span>

          <span>
            <strong>Location:</strong>
            ${event.location || "Location TBA"}
          </span>
        </div>

        <p class="event-slide__description">
          ${event.description || ""}
        </p>

        ${linkHTML}
      </div>
    `;

    return article;
  };

  /**
   * Create the small navigation indicator for each slide.
   */
  const createIndicator = (index) => {
    const button = document.createElement("button");

    button.className = "event-carousel__indicator";
    button.type = "button";

    button.setAttribute(
      "aria-label",
      `Show event ${index + 1}`
    );

    button.addEventListener("click", () => {
      goToSlide(index);
    });

    return button;
  };

  /**
   * Render all event slides and indicators.
   */
  const renderCarousel = () => {
    track.innerHTML = "";
    indicatorsContainer.innerHTML = "";

    events.forEach((event, index) => {
      track.append(createEventSlide(event, index));

      indicatorsContainer.append(
        createIndicator(index)
      );
    });
  };

  /**
   * Move the carousel to a specific slide.
   */
  const goToSlide = (index) => {
    currentSlide = index;

    track.style.transform =
      `translateX(-${currentSlide * 100}%)`;

    updateIndicators();
  };

  /**
   * Update which indicator appears active.
   */
  const updateIndicators = () => {
    const indicators =
      indicatorsContainer.querySelectorAll(
        ".event-carousel__indicator"
      );

    indicators.forEach((indicator, index) => {
      const isActive = index === currentSlide;

      indicator.classList.toggle(
        "is-active",
        isActive
      );

      indicator.setAttribute(
        "aria-current",
        isActive ? "true" : "false"
      );
    });
  };

  /**
   * Move to the previous event.
   */
  const showPreviousSlide = () => {
    const previousIndex =
      currentSlide === 0
        ? events.length - 1
        : currentSlide - 1;

    goToSlide(previousIndex);
  };

  /**
   * Move to the next event.
   */
  const showNextSlide = () => {
    const nextIndex =
      currentSlide === events.length - 1
        ? 0
        : currentSlide + 1;

    goToSlide(nextIndex);
  };

  let autoScrollInterval;

  const carousel = track.closest(".event-carousel");

  const startAutoScroll = () => {
    stopAutoScroll();

    if (
      events.length <= 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      carousel.matches(":hover") ||
      carousel.contains(document.activeElement)
    ) {
      return;
    }

    autoScrollInterval = setInterval(showNextSlide, 5000);
  };

  const stopAutoScroll = () => {
    clearInterval(autoScrollInterval);
  };

  carousel.addEventListener("mouseenter", stopAutoScroll);
  carousel.addEventListener("mouseleave", startAutoScroll);

  carousel.addEventListener("focusin", stopAutoScroll);
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      startAutoScroll();
    }
  });

  previousButton.addEventListener(
    "click",
    showPreviousSlide
  );

  nextButton.addEventListener(
    "click",
    showNextSlide
  );

  /**
   * Fetch events from Sanity and initialize the carousel.
   */
  try {
    track.textContent = "Loading upcoming events...";

    events = await getSanityEvents();

    if (!events.length) {
      track.textContent = "No upcoming events at this time.";
      previousButton.disabled = true;
      nextButton.disabled = true;
      return;
    }

    renderCarousel();
    goToSlide(0);

    previousButton.disabled = events.length <= 1;
    nextButton.disabled = events.length <= 1;

    startAutoScroll();

  } catch (error) {
    console.error("Failed to load Sanity events:", error);

    track.textContent =
      "Upcoming events are temporarily unavailable.";

    previousButton.disabled = true;
    nextButton.disabled = true;
  }
});
