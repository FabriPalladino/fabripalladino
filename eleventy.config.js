import EleventyVitePlugin from "@11ty/eleventy-plugin-vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default function (eleventyConfig) {
  // Dev server: list the network URLs too, so phones on the same Wi-Fi
  // can open the site (it already listens on every interface)
  eleventyConfig.setServerOptions({ showAllHosts: true });

  // Vite plugin
  eleventyConfig.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      resolve: {
        alias: {
          "/assets": path.resolve(__dirname, "src/assets"),
        },
      },
    },
  });

  // Passthrough copy
  eleventyConfig.addPassthroughCopy("src/assets/images");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // Drafts: posts with `draft: true` render in `yarn dev` but are left out of
  // production builds (pages and collections alike).
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // Blog collection
  eleventyConfig.addCollection("blog", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/blog/*.md")
      .sort((a, b) => b.date - a.date);
  });

  // Date filter
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  // ISO date (YYYY-MM-DD) for machine-readable metadata
  eleventyConfig.addFilter("isoDate", (dateObj) => {
    return new Date(dateObj).toISOString().slice(0, 10);
  });

  // Background letters: the first letter or digit of a text, as a capital
  const initial = (text) => {
    const match = String(text ?? "").match(/[\p{L}\p{N}]/u);
    return match ? match[0].toUpperCase() : "";
  };
  eleventyConfig.addFilter("initial", initial);

  // Picks "left" or "right" from a title, so pages differ but stay stable
  eleventyConfig.addFilter("autoSide", (text) => {
    let sum = 0;
    for (const char of String(text ?? "")) sum += char.codePointAt(0);
    return sum % 2 ? "left" : "right";
  });

  // {% backdrop "Heading" %}: a giant initial behind a section
  eleventyConfig.addShortcode("backdrop", (text) => {
    const letter = initial(text);
    return letter
      ? `<div class="section__backdrop" aria-hidden="true"><span class="backdrop-letter">${letter}</span></div>`
      : "";
  });

  // Year shortcode
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
