/* Classifieds: circle one ad and a reply slip appears.
   On the contact page, ?ad=<id> marks the ad the reader circled. */

export function initClassifieds(): void {
  const ads = Array.from(
    document.querySelectorAll<HTMLButtonElement>("button[data-ad]"),
  );
  const slip = document.querySelector<HTMLElement>("[data-reply-slip]");

  if (ads.length && slip) {
    const head = slip.querySelector<HTMLElement>("[data-reply-head]");
    const link = slip.querySelector<HTMLAnchorElement>("[data-reply-link]");
    const proof = slip.querySelector<HTMLAnchorElement>("[data-reply-proof]");

    ads.forEach((ad) => {
      ad.addEventListener("click", () => {
        const wasPressed = ad.getAttribute("aria-pressed") === "true";
        ads.forEach((other) => other.setAttribute("aria-pressed", "false"));

        if (wasPressed) {
          slip.hidden = true;
          return;
        }

        ad.setAttribute("aria-pressed", "true");
        if (head) head.textContent = ad.dataset.head ?? "";
        if (link) link.href = `/contact/?ad=${ad.dataset.ad ?? ""}#ad-${ad.dataset.ad ?? ""}`;
        if (proof) proof.href = ad.dataset.proof ?? "/work/";
        slip.hidden = false;
      });
    });
  }

  const picked = new URLSearchParams(window.location.search).get("ad");
  if (picked) {
    document
      .querySelectorAll<HTMLElement>("[data-reply-item]")
      .forEach((item) => {
        item.classList.toggle("is-circled", item.dataset.replyItem === picked);
      });
  }
}
