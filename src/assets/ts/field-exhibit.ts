// The form field on the home page that comes apart and goes back together.
export function initFieldExhibit(): void {
  const exhibit = document.getElementById("field-exhibit");
  const toggle = document.getElementById("field-exhibit-toggle");
  if (!exhibit || !toggle) return;

  toggle.addEventListener("click", () => {
    const apart = exhibit.dataset.apart !== "true";
    exhibit.dataset.apart = String(apart);
    toggle.setAttribute("aria-pressed", String(apart));
    toggle.textContent = apart ? "Put it back together" : "Take it apart";
  });
}
