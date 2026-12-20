const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  // Support YAML data files in _data/
  eleventyConfig.addDataExtension("yml, yaml", (contents) => yaml.load(contents));

  // Give both Liquid renderers the same fields for the writing indexes.
  for (const name of ["posts", "articles"]) {
    eleventyConfig.addCollection(name, api => api.getFilteredByGlob(`_${name}/*.md`)
      .map(({ data, date, url }) => ({ title: data.title, author: data.author, summary: data.summary, date, url }))
      .sort((a, b) => b.date - a.date));
  }

  // Layout aliases for Jekyll compatibility
  eleventyConfig.addLayoutAlias("article", "articles.html");

  // Parse Jekyll-style dates like "2025-12-05 09:00:00 +0530"
  eleventyConfig.addDateParsing((dateValue) => {
    if (typeof dateValue === "string") {
      const normalized = dateValue.replace(
        /^(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2})\s+([+-]\d{2})(\d{2})$/,
        "$1T$2$3:$4"
      );
      const parsed = new Date(normalized);
      if (!isNaN(parsed.getTime())) {
        return parsed;
      }
    }
    return dateValue;
  });

  // Copy static assets directly to _site/
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("blog/blog_1");
  eleventyConfig.addPassthroughCopy("blog/images");
  eleventyConfig.addPassthroughCopy("tutorials");
  eleventyConfig.addPassthroughCopy("event/reward-rush/*.{js,json,png}");
  eleventyConfig.ignores.add("docs/**");

  // Jekyll URL filters
  eleventyConfig.addFilter("relative_url", (url) => {
    if (!url) return "/";
    return url.startsWith("/") ? url : `/${url}`;
  });
  eleventyConfig.addFilter("absolute_url", (url) => url || "/");

  // Allow unquoted Jekyll-style {% include file.html %}
  eleventyConfig.setLiquidOptions({ dynamicPartials: false });

  // Ignore root documentation clutter and non-site files
  eleventyConfig.ignores.add("assets/**");
  eleventyConfig.ignores.add("*.md");
  eleventyConfig.ignores.add("Gemfile");
  eleventyConfig.ignores.add("Gemfile.lock");
  // The checked-in/generated preview tree is output, not source input.
  eleventyConfig.ignores.add("_site/**");

  return {
    dir: {
      input: ".",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["html", "md", "liquid"],
    htmlTemplateEngine: "liquid",
    markdownTemplateEngine: "liquid",
  };
};
