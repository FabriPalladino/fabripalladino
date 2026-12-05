export function initDarkMode(): void {
  const root = document.documentElement;

  // The starting theme is set by an inline script in base.njk, before first paint.

  // Listen for system preference changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        root.setAttribute("data-theme", e.matches ? "dark" : "light");
      }
    });

  // Toggle button
  document.addEventListener("click", (e) => {
    const toggle = (e.target as HTMLElement).closest(".theme-toggle");
    if (!toggle) return;

    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}
