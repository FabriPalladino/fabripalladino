// "Take this page apart": switches the page between the designed view,
// a structure view (HTML elements drawn over the layout) and an
// accessibility tree built from the live page.

type View = "designed" | "structure" | "tree";

interface TreeNode {
  role: string;
  name: string;
  kids: TreeNode[];
  href?: string | null;
  plain?: boolean;
  title?: boolean;
}

type Described = TreeNode | { flat: TreeNode[] } | null;

const CAPTIONS: Record<View, string> = {
  designed: "The page as I designed it.",
  structure: "The same layout with its HTML elements drawn over it.",
  tree: "What a screen reader is given: roles, names and reading order.",
};

const ROLES: Record<string, string> = {
  NAV: "navigation",
  MAIN: "main",
  UL: "list",
  OL: "list",
  LI: "listitem",
  P: "paragraph",
  DL: "list",
  DT: "term",
  DD: "definition",
  FIGURE: "figure",
  BLOCKQUOTE: "blockquote",
};

const LANDMARKS = new Set(["banner", "navigation", "main", "contentinfo", "region"]);

const STORE_VIEW = "fp-view";
const STORE_SEEN = "fp-views-seen";

function isView(value: string | null): value is View {
  return value === "designed" || value === "structure" || value === "tree";
}

function remember(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the switcher still works for this page.
  }
}

function recall(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function text(el: Element): string {
  return (el.textContent ?? "").replace(/\s+/g, " ").trim();
}

function label(el: Element): string {
  const by = el.getAttribute("aria-labelledby");
  const target = by ? document.getElementById(by) : null;
  if (target) return text(target);
  return el.getAttribute("aria-label") ?? "";
}

function links(el: Element): TreeNode[] {
  return Array.from(el.querySelectorAll("a")).map((a) => ({
    role: "link",
    name: label(a) || text(a),
    href: a.getAttribute("href"),
    kids: [],
  }));
}

function walk(el: Element): TreeNode[] {
  const out: TreeNode[] = [];
  for (const child of Array.from(el.children)) {
    const node = describe(child);
    if (!node) continue;
    if ("flat" in node) out.push(...node.flat);
    else out.push(node);
  }
  return out;
}

function describe(el: Element): Described {
  const tag = el.tagName.toUpperCase();
  if (tag === "SVG" || tag === "SCRIPT" || el.getAttribute("aria-hidden") === "true") return null;

  const heading = /^H([1-6])$/.exec(tag);
  if (heading) {
    return { role: `heading level ${heading[1]}`, name: text(el), kids: links(el), title: heading[1] === "1" };
  }

  switch (tag) {
    case "HEADER":
      return el.closest("article") ? { flat: walk(el) } : { role: "banner", name: "", kids: walk(el) };
    case "FOOTER":
      return el.closest("article") ? { flat: walk(el) } : { role: "contentinfo", name: "", kids: walk(el) };
    case "SECTION":
      return label(el) ? { role: "region", name: label(el), kids: walk(el) } : { flat: walk(el) };
    case "LABEL":
      return null;
    case "INPUT": {
      const forLabel = el.id ? document.querySelector(`label[for="${el.id}"]`) : null;
      return { role: "textbox", name: forLabel ? text(forLabel) : label(el), kids: [] };
    }
    case "BUTTON":
      return { role: "button", name: label(el) || text(el), kids: [] };
    case "ARTICLE":
      return { role: "article", name: label(el), kids: walk(el) };
    case "IMG": {
      const alt = el.getAttribute("alt");
      return alt ? { role: "image", name: alt, kids: [] } : null;
    }
    case "A":
      return { role: "link", name: label(el) || text(el), href: el.getAttribute("href"), kids: [] };
    case "P":
    case "DT":
    case "DD":
      if (tag === "DD" && el.querySelector("ul")) return { role: "definition", name: "", kids: walk(el) };
      return { role: ROLES[tag], name: text(el), kids: links(el) };
    case "UL":
    case "OL":
      return { role: "list", name: `${el.children.length} items`, plain: true, kids: walk(el) };
    case "LI":
      if (!el.querySelector("h3, p, a, ul")) return { role: "listitem", name: text(el), kids: [] };
      return { role: "listitem", name: "", kids: walk(el) };
    default:
      if (ROLES[tag]) return { role: ROLES[tag], name: label(el), kids: walk(el) };
      return { flat: walk(el) };
  }
}

function render(nodes: TreeNode[]): HTMLUListElement {
  const list = document.createElement("ul");
  for (const node of nodes) {
    const item = document.createElement("li");
    if (LANDMARKS.has(node.role)) item.className = "tree__landmark";
    if (node.title) item.className = "tree__title";

    const role = document.createElement("span");
    role.className = "tree__role";
    role.textContent = node.role;
    item.append(role);

    if (node.name) {
      let name: HTMLElement;
      if (node.role === "link") {
        const anchor = document.createElement("a");
        anchor.href = node.href ?? "#";
        anchor.textContent = node.name;
        name = anchor;
      } else {
        name = document.createElement("span");
        name.textContent = node.plain ? node.name : `“${node.name}”`;
      }
      name.classList.add("tree__name");
      item.append(name);
    }

    // A list item that holds one simple thing shows it on the same line.
    if (node.role === "listitem" && node.kids.length === 1 && node.kids[0].kids.length === 0) {
      const only = render(node.kids).firstElementChild;
      if (only) item.append(...Array.from(only.childNodes));
    } else if (node.kids.length > 0) {
      item.append(render(node.kids));
    }
    list.append(item);
  }
  return list;
}

export function initViews(): void {
  const root = document.documentElement;
  const page = document.querySelector<HTMLElement>(".page");
  const tree = document.getElementById("tree");
  const treeBody = tree?.querySelector<HTMLElement>(".container");
  const form = document.getElementById("views");
  const caption = document.getElementById("views-caption");
  const opener = document.getElementById("views-toggle");
  const openerText = opener?.querySelector("span");
  const hint = document.querySelector<HTMLElement>(".views-hint");
  if (!page || !tree || !treeBody || !form || !caption || !opener || !openerText) return;

  // Tag names for the structure view labels.
  page.querySelectorAll<HTMLElement>("*").forEach((el) => {
    el.dataset.el = el.tagName.toLowerCase();
  });

  const buildTree = (): void => {
    treeBody.textContent = "";
    const heading = document.createElement("h1");
    heading.textContent = "Accessibility tree";
    const intro = document.createElement("p");
    intro.textContent = "Built just now from the page you were reading. The links still work.";
    treeBody.append(heading, intro, render(walk(page)));
  };

  const apply = (view: View, keepScroll = false): void => {
    if (view === "designed") delete root.dataset.view;
    else root.dataset.view = view;
    if (view === "tree") buildTree();
    page.hidden = view === "tree";
    tree.hidden = view !== "tree";
    caption.textContent = CAPTIONS[view];
    if (!keepScroll) window.scrollTo(0, 0);
  };

  const show = (view: View): void => {
    remember(STORE_VIEW, view);
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !calm) doc.startViewTransition(() => apply(view));
    else apply(view);
  };

  form.addEventListener("change", (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.name === "view" && isView(input.value)) show(input.value);
  });

  // The switcher stays folded until asked for.
  const setOpen = (open: boolean, focus = false): void => {
    form.hidden = !open;
    opener.setAttribute("aria-expanded", String(open));
    openerText.textContent = open ? "Close" : "Take this page apart";
    if (open) {
      remember(STORE_SEEN, "1");
      if (hint) hint.hidden = true;
      if (focus) form.querySelector<HTMLInputElement>("input:checked")?.focus();
    }
  };

  if (hint && recall(STORE_SEEN)) hint.hidden = true;
  opener.addEventListener("click", () => setOpen(form.hidden, true));

  // The handwritten note is a first-screen nudge: it steps aside once you scroll.
  if (hint) {
    window.addEventListener(
      "scroll",
      () => hint.classList.toggle("is-away", window.scrollY > window.innerHeight * 0.5),
      { passive: true },
    );
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !form.hidden) {
      setOpen(false);
      opener.focus();
    }
  });

  // A view can be opened directly (#structure, #tree) or carried over from the
  // last page. Then the switcher starts open, so the way back is in sight.
  const fromHash = window.location.hash.replace("#", "");
  const start = isView(fromHash) ? fromHash : recall(STORE_VIEW);
  if (isView(start) && start !== "designed") {
    const input = document.getElementById(`view-${start}`);
    if (input instanceof HTMLInputElement) input.checked = true;
    apply(start, true);
    setOpen(true);
  }
}
