// Buttons with data-copy put that value on the clipboard and say so
// in the .copy-status element beside them.
export function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    const status = button.parentElement?.querySelector<HTMLElement>(".copy-status");
    let timer: number | undefined;

    const report = (copied: boolean): void => {
      if (!status) return;
      status.textContent = copied ? "copied ✓" : "select it and copy";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        status.textContent = "";
      }, 2600);
    };

    button.addEventListener("click", () => {
      const value = button.dataset.copy ?? "";
      if (!navigator.clipboard?.writeText) {
        report(false);
        return;
      }
      navigator.clipboard.writeText(value).then(
        () => report(true),
        () => report(false),
      );
    });
  });
}
