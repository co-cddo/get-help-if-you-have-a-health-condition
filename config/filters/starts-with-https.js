module.exports = function(eleventyConfig) {
  
  eleventyConfig.addFilter("startsWithHttps", function (value) {
    return value && value.startsWith("https://");
  });

};
