const eleventyEnv = process.env.ELEVENTY_ENV || "development";
const pathPrefix = process.env.ELEVENTY_PATH_PREFIX || "/";

// Ensure trailing slash is removed from baseURL (for clean joins)
const baseURL =
  eleventyEnv === "production"
    ? "https://get-help-if-you-have-a-health-condition.digital.cabinet-office.gov.uk"
    : "http://localhost:8080";

// Useful for metadata like Open Graph
const fullSiteUrl = `${baseURL}${pathPrefix}`.replace(/\/+$/, "");

module.exports = {
  siteEnvironment: eleventyEnv,
  serviceName: "Get help if you have a health condition",
  siteName: "GOV.UK",
  siteDescription: "Managing a long term health condition or disability",
  siteEmail: "health-work-research@digital.cabinet-office.gov.uk",
  pathPrefix,
  fullSiteUrl,
  siteOgImage: `${fullSiteUrl}/assets/images/govuk-opengraph-image.png`
};
