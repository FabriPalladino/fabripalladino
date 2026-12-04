import { initDarkMode } from "./dark-mode";
import { initScrollReveal } from "./scroll-reveal";
import { initFieldExhibit } from "./field-exhibit";
import { initHeroLetter } from "./hero-letter";
import { initViews } from "./views";
import { initCopyButtons } from "./copy-button";

initDarkMode();

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initHeroLetter();
  initFieldExhibit();
  initViews();
  initCopyButtons();
});
