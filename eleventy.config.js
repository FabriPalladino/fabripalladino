import EleventyVitePlugin from "@11ty/eleventy-plugin-vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default function (eleventyConfig) {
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

  // Blog collection
  eleventyConfig.addCollection("blog", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/blog/*.md")
      .sort((a, b) => b.date - a.date);
  });

  // Case files collection, ordered by the "order" front matter field
  eleventyConfig.addCollection("work", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/work/*.md")
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));
  });

  // First N items of an array
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));

  // Items whose url differs from the given one
  eleventyConfig.addFilter("exceptUrl", (arr, url) =>
    (arr || []).filter((item) => item.url !== url),
  );

  // The featured item of a collection, or its first item
  eleventyConfig.addFilter("featured", (arr) => {
    const list = arr || [];
    return list.find((item) => item.data.featured) || list[0];
  });

  // The item after the one with the given url, wrapping to the first
  eleventyConfig.addFilter("nextAfter", (arr, url) => {
    const list = arr || [];
    const i = list.findIndex((item) => item.url === url);
    if (i === -1 || list.length < 2) return null;
    return list[(i + 1) % list.length];
  });

  // Estimated reading time in minutes
  eleventyConfig.addFilter("readingTime", (content) => {
    const words = String(content || "")
      .replace(/<[^>]*>/g, " ")
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
  });

  // Series name for a post, from the first tag that matches _data/series.json
  eleventyConfig.addFilter("seriesName", (tags, series) => {
    const match = (series || []).find((s) => (tags || []).includes(s.tag));
    return match ? match.name : "";
  });

  // Date filter
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  // Dateline shortcode: today's date in newspaper style, set at build time
  eleventyConfig.addShortcode("dateline", () =>
    new Date().toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  );

  // Short numeric date for lists
  eleventyConfig.addFilter("shortDate", (dateObj) =>
    new Date(dateObj).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  );

  // Machine-readable date for <time datetime>
  eleventyConfig.addFilter("isoDate", (dateObj) =>
    new Date(dateObj).toISOString().slice(0, 10),
  );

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
