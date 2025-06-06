const eleventyEnv = process.env.ELEVENTY_ENV || "development";

const pathPrefix =
  eleventyEnv === "production"
    ? "/get-help-if-you-have-a-health-condition/"
    : "/";

const baseURL =
  eleventyEnv === "production"
    ? "https://co-cddo.github.io"
    : "http://localhost:8080";

// fullSiteUrl: combine baseURL + pathPrefix (remove leading/trailing slashes in pathPrefix for clean join)
const fullSiteUrl = `${baseURL}${pathPrefix.replace(/^\/|\/$/g, '')}`; 

module.exports = {
  siteEnvironment: eleventyEnv,
  serviceName: "Get help if you have a health condition",
  siteName: "GOV.UK",
  siteDescription: "Managing a long term health condition or disability",
  siteEmail: "health-work-research@digital.cabinet-office.gov.uk",
  pathPrefix,
  fullSiteUrl
};
