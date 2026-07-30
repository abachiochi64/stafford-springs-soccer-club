"use strict";

document.addEventListener("DOMContentLoaded", () => {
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
    !nextButton ||
    typeof events === "undefined" ||
    events.length === 0
  ) {
    return;
  }

  let currentSlide = 0;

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

    article.innerHTML = `
      <div class="event-slide__media">
        <img
          src="${event.image}"
          alt=""
        >
      </div>

      <div class="event-slide__content">
        <p class="event-slide__category">
          ${event.category}
        </p>

        <h3 class="event-slide__title">
          ${event.title}
        </h3>

        <div class="event-slide__meta">
          <span>
            <strong>Date:</strong> ${event.date}
          </span>

          <span>
            <strong>Time:</strong> ${event.time}
          </span>

          <span>
            <strong>Location:</strong> ${event.location}
          </span>
        </div>

        <p class="event-slide__description">
          ${event.description}
        </p>

        <div>
          <a
            class="button button--secondary"
            href="${event.link}"
          >
            Event Details
          </a>
        </div>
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
   * Wrap back to the final slide when needed.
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
   * Wrap back to the first slide when needed.
   */
  const showNextSlide = () => {
    const nextIndex =
      currentSlide === events.length - 1
        ? 0
        : currentSlide + 1;

    goToSlide(nextIndex);
  };

  previousButton.addEventListener(
    "click",
    showPreviousSlide
  );

  nextButton.addEventListener(
    "click",
    showNextSlide
  );

  renderCarousel();
  goToSlide(0);
});