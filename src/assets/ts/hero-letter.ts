// Cuts the giant hero letter at the lower edge of the hero, whatever its height.
export function initHeroLetter(): void {
  const main = document.getElementById("main");
  const hero = main?.querySelector<HTMLElement>(".hero, .article__header");
  if (!main || !hero || !main.querySelector(".hero-letter")) return;

  const measure = (): void => {
    const top = hero.getBoundingClientRect().top - main.getBoundingClientRect().top;
    main.style.setProperty("--fp-hero-height", `${Math.round(top + hero.offsetHeight)}px`);
  };

  measure();
  new ResizeObserver(measure).observe(hero);
}
