module.exports = function (eleventyConfig) {
  // kopiowanie assets
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/nothing.php");
  eleventyConfig.addPassthroughCopy("src/send.php");
  eleventyConfig.addPassthroughCopy("/favicon.png");

  eleventyConfig.addWatchTarget("src/js");
  eleventyConfig.addWatchTarget("src/css");

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "dist",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    templateFormats: ["html", "njk", "md"],
  };
};
