import { initDarkMode } from "./dark-mode";
import { initScrollReveal } from "./scroll-reveal";
import { initFonts } from "./fonts";
import { initClassifieds } from "./classifieds";

initDarkMode();
initFonts();

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initClassifieds();
});
