/**
 * Matrix UI Guide theme toggle.
 *
 * This module stores the user's light or dark preference locally and keeps the toggle state synchronized with
 * the document theme. It is independent from guide navigation so either feature can evolve safely.
 */
(function initializeThemeToggleModule() {
  "use strict";

  /**
   * Storage key and theme ids are constants because localStorage values become a small browser contract.
   */
  const THEME_STORAGE_KEY = "matrix-guide-theme";
  const LIGHT_THEME = "light";
  const DARK_THEME = "dark";
  const THEME_TOGGLE_SELECTOR = "#theme-toggle";

  /**
   * Reads a saved theme value while protecting the page from restricted-storage browser modes.
   *
   * @returns {string|null} The saved theme name when available, otherwise null.
   */
  function readStoredTheme() {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch (error) {
      // Some privacy modes block localStorage, so the page falls back to system preference.
      console.warn("Matrix guide theme preference could not be read.", error);
      return null;
    }
  }

  /**
   * Persists the selected theme while tolerating browsers that block localStorage writes.
   *
   * @param {string} theme - Theme name to store for future page loads.
   * @returns {void}
   */
  function writeStoredTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // Failed persistence should not prevent the current page from switching themes.
      console.warn("Matrix guide theme preference could not be saved.", error);
    }
  }

  /**
   * Determines the first theme to apply from storage or the user's system color preference.
   *
   * @returns {string} Initial theme name.
   */
  function getInitialTheme() {
    const storedTheme = readStoredTheme();

    // A valid stored preference wins because it represents an explicit user choice.
    if (storedTheme === DARK_THEME || storedTheme === LIGHT_THEME) {
      return storedTheme;
    }

    // System preference is used only when the user has not chosen a guide-specific theme.
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return DARK_THEME;
    }

    return LIGHT_THEME;
  }

  /**
   * Applies the selected theme to the root element and updates the toggle's accessible state.
   *
   * @param {HTMLButtonElement} toggle - Button that switches between light and dark themes.
   * @param {string} theme - Theme name to apply.
   * @returns {void}
   */
  function applyTheme(toggle, theme) {
    const isDarkTheme = theme === DARK_THEME;
    const toggleLabel = isDarkTheme ? "Switch to light theme" : "Switch to dark theme";

    document.documentElement.dataset.theme = theme;
    toggle.setAttribute("aria-pressed", String(isDarkTheme));
    toggle.setAttribute("aria-label", toggleLabel);
  }

  /**
   * Flips between light and dark themes when the toggle is clicked.
   *
   * @param {HTMLButtonElement} toggle - Button whose current state identifies the next theme.
   * @returns {void}
   */
  function toggleTheme(toggle) {
    const currentTheme = document.documentElement.dataset.theme || LIGHT_THEME;

    // The toggle is binary, so the next theme is always the opposite of the current root theme.
    const nextTheme = currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;

    applyTheme(toggle, nextTheme);
    writeStoredTheme(nextTheme);
  }

  /**
   * Binds the toggle after the document shell has been parsed.
   *
   * @returns {void}
   */
  function initializeThemeToggle() {
    const toggle = document.querySelector(THEME_TOGGLE_SELECTOR);

    // A missing toggle is non-fatal because the guide content remains usable without theme switching.
    if (!(toggle instanceof HTMLButtonElement)) {
      console.warn("Matrix guide theme toggle button was not found.");
      return;
    }

    applyTheme(toggle, getInitialTheme());

    /**
     * Handles toggle clicks by delegating to the shared theme-switching logic.
     *
     * @returns {void}
     */
    function handleThemeToggleClick() {
      toggleTheme(toggle);
    }

    toggle.addEventListener("click", handleThemeToggleClick);
  }

  document.addEventListener("DOMContentLoaded", initializeThemeToggle);
})();
