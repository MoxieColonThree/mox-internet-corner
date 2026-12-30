module.exports = async function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("assets/*");
    eleventyConfig.addPassthroughCopy("assets/collections/*");
    eleventyConfig.addPassthroughCopy("assets/collections/fgames/*");
    eleventyConfig.addPassthroughCopy("assets/blog/*");
    eleventyConfig.addPassthroughCopy("assets/blog/css/*");
    eleventyConfig.addPassthroughCopy("favicon.png");
    eleventyConfig.addPassthroughCopy("style/*");
    eleventyConfig.addPassthroughCopy("favicon.bmp")
    
    const { EleventyRenderPlugin } = await import("@11ty/eleventy");
	  eleventyConfig.addPlugin(EleventyRenderPlugin);
  };