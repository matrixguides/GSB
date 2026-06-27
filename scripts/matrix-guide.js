/**
 * Matrix UI Guide interaction controller.
 *
 * This module owns section navigation, mobile sidebar visibility, keyboard shortcuts, and screenshot lightbox
 * behavior for the static guide page. It depends only on DOM elements declared in index.html.
 */
(function initializeMatrixGuideModule() {
  "use strict";

  /**
   * Centralized selectors keep JavaScript behavior tied to explicit structural hooks in the HTML.
   */
  const SELECTORS = {
    sidebar: ".sidebar",
    sidebarBackdrop: "#sidebar-backdrop",
    sidebarItem: ".sidebar-item",
    contentPanel: ".content-panel",
    activePanel: ".content-panel.active",
    progress: "#guide-progress",
    previousButton: "#nav-prev",
    nextButton: "#nav-next",
    menuToggle: "#menu-toggle",
    lightbox: "#lightbox",
    lightboxClose: "#lightbox-close",
    lightboxImage: "#lightbox-img",
    lightboxTrigger: ".lightbox-trigger",
    guideSidebar: "#guide-sidebar",
    guidePanels: "#guide-panels",
  };

  /**
   * Keyboard names are kept as constants because the handlers compare browser-provided event values directly.
   */
  const KEYS = {
    escape: "Escape",
    arrowLeft: "ArrowLeft",
    arrowRight: "ArrowRight",
  };

  /**
   * Ordered section identifiers mirror the sidebar order and drive previous/next navigation.
   */
  let sectionOrder = [];

  /**
   * Retrieves a required element and fails fast when markup and behavior are out of sync.
   *
   * @param {string} selector - CSS selector for the element required by the interaction layer.
   * @returns {Element} The first matching element.
   * @throws {Error} When the expected element is not present in the document.
   */
  function getRequiredElement(selector) {
    const element = document.querySelector(selector);

    // A missing required element means the static markup was changed without updating this controller.
    if (!element) {
      throw new Error(`Matrix guide element missing: ${selector}`);
    }

    return element;
  }

  /**
   * Inserts trusted static content before event listeners query sidebar items and guide panels.
   *
   * @returns {void}
   * @throws {Error} When the content module did not load before this controller.
   */
  function renderStaticGuideContent() {
    const content = window.MATRIX_GUIDE_CONTENT;

    // The content script must run first because navigation binds to the generated buttons and panels.
    if (!content) {
      throw new Error("Matrix guide content module did not load.");
    }

    getRequiredElement(SELECTORS.guideSidebar).innerHTML = content.sidebarHtml;
    getRequiredElement(SELECTORS.guidePanels).innerHTML = content.panelsHtml;
  }

  /**
   * Collects section identifiers from the sidebar controls in visual order.
   *
   * @param {NodeListOf<Element>} sidebarItems - Sidebar buttons that target guide panels.
   * @returns {string[]} Ordered section identifiers used by navigation controls.
   */
  function collectSectionOrder(sidebarItems) {
    const order = [];

    // The sidebar is the single source of truth for the user's reading path through the guide.
    for (const item of sidebarItems) {
      if (item instanceof HTMLElement && item.dataset.target) {
        order.push(item.dataset.target);
      }
    }

    return order;
  }

  /**
   * Shows or hides the mobile sidebar and its backdrop together.
   *
   * @param {boolean} isOpen - Whether the mobile sidebar should be visible.
   * @returns {void}
   */
  function setSidebarOpen(isOpen) {
    const sidebar = getRequiredElement(SELECTORS.sidebar);
    const backdrop = getRequiredElement(SELECTORS.sidebarBackdrop);

    sidebar.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);
  }

  /**
   * Sets a navigation button's visibility without removing its layout footprint.
   *
   * @param {Element} button - Previous or next button from the panel navigation.
   * @param {boolean} isVisible - Whether the button should be available for the current section.
   * @returns {void}
   */
  function setNavigationButtonVisibility(button, isVisible) {
    button.style.visibility = isVisible ? "visible" : "hidden";
  }

  /**
   * Updates the progress label to reflect the active section and total section count.
   *
   * @param {number} sectionIndex - Zero-based index of the currently visible section.
   * @returns {void}
   */
  function updateProgress(sectionIndex) {
    const progress = getRequiredElement(SELECTORS.progress);
    const activeStep = String(sectionIndex + 1).padStart(2, "0");
    const totalSteps = String(sectionOrder.length).padStart(2, "0");

    progress.textContent = `${activeStep} / ${totalSteps}`;
  }

  /**
   * Activates a guide panel and synchronizes sidebar, progress, navigation, and mobile-menu state.
   *
   * @param {string} sectionId - Panel identifier from a sidebar button's data-target attribute.
   * @returns {void}
   */
  function showPanel(sectionId) {
    const panel = document.querySelector(`${SELECTORS.contentPanel}[data-section="${sectionId}"]`);
    const sidebarItem = document.querySelector(`${SELECTORS.sidebarItem}[data-target="${sectionId}"]`);
    const sectionIndex = sectionOrder.indexOf(sectionId);

    // Invalid section ids are ignored so a stale button cannot leave the guide in a half-active state.
    if (!panel || !sidebarItem || sectionIndex === -1) {
      return;
    }

    document.querySelectorAll(SELECTORS.contentPanel).forEach(deactivateElement);
    panel.classList.add("active");

    document.querySelectorAll(SELECTORS.sidebarItem).forEach(deactivateElement);
    sidebarItem.classList.add("active");

    updateProgress(sectionIndex);
    setNavigationButtonVisibility(getRequiredElement(SELECTORS.previousButton), sectionIndex > 0);
    setNavigationButtonVisibility(
      getRequiredElement(SELECTORS.nextButton),
      sectionIndex < sectionOrder.length - 1,
    );
    setSidebarOpen(false);
  }

  /**
   * Removes the active class from an element during panel and sidebar state changes.
   *
   * @param {Element} element - Element that may currently be marked active.
   * @returns {void}
   */
  function deactivateElement(element) {
    element.classList.remove("active");
  }

  /**
   * Opens the lightbox around a screenshot while preserving the clicked image's accessibility text.
   *
   * @param {string} source - Image URL to display in the overlay.
   * @param {string} altText - Alternate text copied from the thumbnail image.
   * @returns {void}
   */
  function openLightbox(source, altText) {
    const lightbox = getRequiredElement(SELECTORS.lightbox);
    const lightboxImage = getRequiredElement(SELECTORS.lightboxImage);

    lightboxImage.setAttribute("src", source);
    lightboxImage.setAttribute("alt", altText);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /**
   * Closes the lightbox and restores page scrolling.
   *
   * @returns {void}
   */
  function closeLightbox() {
    getRequiredElement(SELECTORS.lightbox).classList.remove("open");
    document.body.style.overflow = "";
  }

  /**
   * Handles sidebar clicks by reading the target section from the clicked control.
   *
   * @param {MouseEvent} event - Click event from a sidebar navigation button.
   * @returns {void}
   */
  function handleSidebarClick(event) {
    event.preventDefault();

    if (event.currentTarget instanceof HTMLElement && event.currentTarget.dataset.target) {
      showPanel(event.currentTarget.dataset.target);
    }
  }

  /**
   * Moves to the previous section when the active panel is not the first step.
   *
   * @returns {void}
   */
  function showPreviousPanel() {
    const current = getRequiredElement(SELECTORS.activePanel);
    const currentSection = current.getAttribute("data-section");
    const sectionIndex = sectionOrder.indexOf(currentSection || "");

    if (sectionIndex > 0) {
      showPanel(sectionOrder[sectionIndex - 1]);
    }
  }

  /**
   * Moves to the next section when the active panel is not the final step.
   *
   * @returns {void}
   */
  function showNextPanel() {
    const current = getRequiredElement(SELECTORS.activePanel);
    const currentSection = current.getAttribute("data-section");
    const sectionIndex = sectionOrder.indexOf(currentSection || "");

    if (sectionIndex < sectionOrder.length - 1) {
      showPanel(sectionOrder[sectionIndex + 1]);
    }
  }

  /**
   * Opens a screenshot in the lightbox when an image thumbnail is clicked.
   *
   * @param {MouseEvent} event - Click event from a screenshot image.
   * @returns {void}
   */
  function handleLightboxTriggerClick(event) {
    if (event.currentTarget instanceof HTMLImageElement) {
      openLightbox(event.currentTarget.src, event.currentTarget.alt);
    }
  }

  /**
   * Closes the lightbox only when the user clicks the overlay outside the displayed image.
   *
   * @param {MouseEvent} event - Click event from the lightbox overlay.
   * @returns {void}
   */
  function handleLightboxOverlayClick(event) {
    if (event.target === event.currentTarget) {
      closeLightbox();
    }
  }

  /**
   * Handles keyboard shortcuts for lightbox dismissal and section navigation.
   *
   * @param {KeyboardEvent} event - Browser keyboard event.
   * @returns {void}
   */
  function handleKeyboardNavigation(event) {
    const lightbox = getRequiredElement(SELECTORS.lightbox);

    // Escape belongs to the modal layer while the lightbox is open, so panel shortcuts wait until it closes.
    if (lightbox.classList.contains("open")) {
      if (event.key === KEYS.escape) {
        closeLightbox();
      }

      return;
    }

    if (event.key === KEYS.arrowRight) {
      showNextPanel();
    }

    if (event.key === KEYS.arrowLeft) {
      showPreviousPanel();
    }
  }

  /**
   * Toggles the mobile navigation drawer from the fixed menu button.
   *
   * @returns {void}
   */
  function toggleMobileMenu() {
    const sidebar = getRequiredElement(SELECTORS.sidebar);
    setSidebarOpen(!sidebar.classList.contains("open"));
  }

  /**
   * Registers all event listeners needed by guide navigation and screenshot viewing.
   *
   * @returns {void}
   */
  function bindEvents() {
    document.querySelectorAll(SELECTORS.sidebarItem).forEach(bindSidebarItem);
    document.querySelectorAll(SELECTORS.lightboxTrigger).forEach(bindLightboxTrigger);
    getRequiredElement(SELECTORS.previousButton).addEventListener("click", showPreviousPanel);
    getRequiredElement(SELECTORS.nextButton).addEventListener("click", showNextPanel);
    getRequiredElement(SELECTORS.lightboxClose).addEventListener("click", closeLightbox);
    getRequiredElement(SELECTORS.lightbox).addEventListener("click", handleLightboxOverlayClick);
    getRequiredElement(SELECTORS.menuToggle).addEventListener("click", toggleMobileMenu);
    getRequiredElement(SELECTORS.sidebarBackdrop).addEventListener("click", closeMobileMenu);
    document.addEventListener("keydown", handleKeyboardNavigation);
  }

  /**
   * Attaches click behavior to one sidebar item.
   *
   * @param {Element} item - Sidebar button that reveals a content panel.
   * @returns {void}
   */
  function bindSidebarItem(item) {
    item.addEventListener("click", handleSidebarClick);
  }

  /**
   * Attaches lightbox behavior to one screenshot thumbnail.
   *
   * @param {Element} image - Screenshot image that can be expanded in the overlay.
   * @returns {void}
   */
  function bindLightboxTrigger(image) {
    image.addEventListener("click", handleLightboxTriggerClick);
  }

  /**
   * Closes the mobile menu in response to backdrop clicks or section changes.
   *
   * @returns {void}
   */
  function closeMobileMenu() {
    setSidebarOpen(false);
  }

  /**
   * Initializes guide state after the DOM has loaded.
   *
   * @returns {void}
   */
  function initializeGuide() {
    renderStaticGuideContent();

    const sidebarItems = document.querySelectorAll(SELECTORS.sidebarItem);
    sectionOrder = collectSectionOrder(sidebarItems);

    bindEvents();
    showPanel("01");
  }

  /**
   * Starts the controller and reports structural failures without breaking the rest of the page.
   *
   * @returns {void}
   */
  function handleDocumentReady() {
    try {
      initializeGuide();
    } catch (error) {
      console.error("Matrix guide initialization failed.", error);
    }
  }

  document.addEventListener("DOMContentLoaded", handleDocumentReady);
})();
