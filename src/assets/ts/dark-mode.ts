/* Morning edition (light) and Evening edition (dark).
   The inline script in base.njk sets data-theme before first paint;
   this module keeps the edition switch in sync and stores the choice. */

type Edition = "light" | "dark";

const STORAGE_KEY = "theme";

function readStored(): Edition | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function store(edition: Edition): void {
  try {
    localStorage.setItem(STORAGE_KEY, edition);
  } catch {
    /* Storage can be blocked; the choice then lasts for this page only */
  }
}

function syncButtons(edition: Edition): void {
  document
    .querySelectorAll<HTMLButtonElement>("[data-edition]")
    .forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.edition === edition),
      );
    });
}

function apply(edition: Edition): void {
  document.documentElement.setAttribute("data-theme", edition);
  syncButtons(edition);
}

export function initDarkMode(): void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const initial: Edition = readStored() ?? (media.matches ? "dark" : "light");
  apply(initial);

  // Follow the system setting until the reader picks an edition
  media.addEventListener("change", (e) => {
    if (!readStored()) apply(e.matches ? "dark" : "light");
  });

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("[data-edition]");
    if (!button) return;
    const edition = button.dataset.edition === "dark" ? "dark" : "light";
    apply(edition);
    store(edition);
  });
}
