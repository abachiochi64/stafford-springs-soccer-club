"use strict";


document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const dropdownItems = document.querySelectorAll(
    ".primary-nav__item--dropdown"
  );

  /**
   * Close one dropdown and update its accessibility state.
   */
  const closeDropdown = (dropdownItem) => {
    const button = dropdownItem.querySelector(
      ".primary-nav__dropdown-button"
    );

    dropdownItem.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  };

  /**
   * Close every dropdown except an optional dropdown that should remain open.
   */
  const closeAllDropdowns = (exception = null) => {
    dropdownItems.forEach((dropdownItem) => {
      if (dropdownItem !== exception) {
        closeDropdown(dropdownItem);
      }
    });
  };

  /**
   * Close the entire mobile navigation.
   */
  const closeMobileNav = () => {
    if (!navToggle || !primaryNav) {
      return;
    }

    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");

    closeAllDropdowns();
  };

  /**
   * Open or close the mobile navigation when the menu button is pressed.
   */
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen =
        navToggle.getAttribute("aria-expanded") === "true";

      primaryNav.classList.toggle("is-open", !isOpen);
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen
          ? "Open navigation menu"
          : "Close navigation menu"
      );

      if (isOpen) {
        closeAllDropdowns();
      }
    });
  }

  /**
   * Give each dropdown button click behavior.
   */
  dropdownItems.forEach((dropdownItem) => {
    const button = dropdownItem.querySelector(
      ".primary-nav__dropdown-button"
    );

    button.addEventListener("click", () => {
      const isOpen =
        button.getAttribute("aria-expanded") === "true";

      closeAllDropdowns(dropdownItem);

      dropdownItem.classList.toggle("is-open", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /**
   * Close menus when the user clicks outside the header.
   */
  document.addEventListener("click", (event) => {
    const siteHeader = event.target.closest(".site-header");

    if (!siteHeader) {
      closeMobileNav();
      closeAllDropdowns();
    }
  });

  /**
   * Escape is a standard keyboard command for closing menus.
   */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    const openDropdownButton = document.querySelector(
      '.primary-nav__dropdown-button[aria-expanded="true"]'
    );

    closeMobileNav();
    closeAllDropdowns();

    if (openDropdownButton) {
      openDropdownButton.focus();
    } else if (navToggle) {
      navToggle.focus();
    }
  });

  /**
   * Reset mobile-only classes if the browser is resized to desktop size.
   */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) {
      closeMobileNav();
    }
  });
});